import AppKit

@MainActor
final class CalculatorBarView: NSView {
    private static let glassToolWidth: CGFloat = 36
    let expression = NSTextField()
    let result = NSTextField(wrappingLabelWithString: "0.0")
    let moreButton = NSButton()
    let lockButton = NSButton()
    let helpButton = NSButton()
    let copyButton = NSButton()
    private let resultScroll = NSScrollView()
    private let resultDocument = FlippedResultDocumentView()
    private let feedback = NSTextField(wrappingLabelWithString: "")
    private var tools: [NSButton] { [moreButton, lockButton, helpButton] }
    private var widthScale: CGFloat { min(1, bounds.width / 1200) }
    var usesLiquidGlass = false { didSet { needsLayout = true } }
    var maximumHeight: CGFloat = .greatestFiniteMagnitude {
        didSet {
            if oldValue != maximumHeight { needsLayout = true }
        }
    }

    var moreMenuAnchorRect: NSRect {
        let width = Self.glassToolWidth * widthScale
        return moreButton.bounds.insetBy(dx: (moreButton.bounds.width - width) / 2, dy: 0)
    }

    init() {
        super.init(frame: .zero)

        let inputFont = NSFont.systemFont(ofSize: 24, weight: .light)
        expression.font = inputFont
        expression.isBordered = false
        expression.isBezeled = false
        expression.drawsBackground = false
        expression.focusRingType = .none
        expression.usesSingleLineMode = true
        expression.cell?.isScrollable = true
        expression.cell?.sendsActionOnEndEditing = false

        result.alignment = .right
        result.font = .systemFont(ofSize: 28, weight: .semibold)
        result.textColor = NSColor(named: "TextPrimary") ?? .labelColor
        result.lineBreakMode = .byCharWrapping
        result.maximumNumberOfLines = 0

        resultScroll.drawsBackground = false
        resultScroll.borderType = .noBorder
        resultScroll.autohidesScrollers = true
        resultScroll.hasVerticalScroller = false
        resultScroll.hasHorizontalScroller = false
        resultDocument.addSubview(result)
        resultScroll.documentView = resultDocument

        feedback.font = .systemFont(ofSize: 12, weight: .medium)
        feedback.maximumNumberOfLines = 2
        feedback.cell?.truncatesLastVisibleLine = true
        feedback.isHidden = true
        (tools + [expression, resultScroll, copyButton, feedback]).forEach { addSubview($0) }
        updateLocalization()
    }

    required init?(coder: NSCoder) { nil }

    func updateLocalization() {
        expression.placeholderAttributedString = NSAttributedString(
            string: L10n.text("Start typing…"),
            attributes: [
                .font: NSFont.systemFont(ofSize: 24, weight: .light),
                .foregroundColor: NSColor.labelColor.withAlphaComponent(0.26)
            ]
        )
        expression.setAccessibilityLabel(L10n.text("Expression"))
        result.setAccessibilityLabel(L10n.text("Result"))
    }

    override func layout() {
        super.layout()
        let width = bounds.width
        let scale = widthScale
        let centerY = bounds.maxY - CalculatorPanel.barHeight / 2 - 3
        let toolbarCenters: [CGFloat] = [64, 113, 163]
        let buttonWidth = (usesLiquidGlass ? Self.glassToolWidth : 48) * scale
        for (button, center) in zip(tools, toolbarCenters) {
            button.frame = NSRect(x: center * scale - buttonWidth / 2, y: centerY - 16,
                                  width: buttonWidth, height: 32)
        }

        let copyCenter = round(width * 0.8675)
        let resultEnd = copyCenter - 26
        let resultWidth = singleRowResultWidth(for: width)
        let resultStart = resultEnd - resultWidth
        let extended = extendedResultMetrics(for: width, maxBarHeight: maximumHeight)
        let height = extended.visible
        let needsScroll = height > 0 && extended.content > height
        let copyY = height > 0 ? 8 + min(height, 36) / 2 : centerY
        copyButton.frame = NSRect(x: copyCenter - 17, y: copyY - 16, width: 34, height: 32)
        let feedbackStart = copyButton.frame.maxX + 5
        let feedbackWidth = max(1, floor(width - feedbackStart - 8))
        if feedback.preferredMaxLayoutWidth != feedbackWidth {
            feedback.preferredMaxLayoutWidth = feedbackWidth
        }
        feedback.frame = centeredFrame(for: feedback, x: feedbackStart, y: copyY, width: feedbackWidth)

        resultScroll.isHidden = result.isHidden
        if resultScroll.hasVerticalScroller != needsScroll {
            resultScroll.hasVerticalScroller = needsScroll
        }
        if height > 0 {
            resultScroll.frame = NSRect(x: 24, y: 8, width: extendedResultWidth(for: width), height: height)
            resultScroll.tile()
            let docWidth = max(1, resultScroll.contentSize.width)
            let docHeight = max(height, extended.content)
            resultDocument.frame = NSRect(x: 0, y: 0, width: docWidth, height: docHeight)
            result.frame = NSRect(x: 0, y: 0, width: docWidth, height: docHeight)
        } else {
            resultScroll.frame = centeredFrame(for: result, x: resultStart, y: centerY, width: resultWidth)
            resultScroll.tile()
            let docSize = resultScroll.contentSize
            resultDocument.frame = NSRect(origin: .zero, size: docSize)
            result.frame = NSRect(origin: .zero, size: docSize)
        }

        let expressionStart = 220 * scale
        expression.frame = centeredFrame(
            for: expression, x: expressionStart, y: centerY + 2,
            width: max(1, (height > 0 ? width - 24 : resultStart - 18) - expressionStart)
        )
    }

    func height(fittingWidth width: CGFloat, maxHeight: CGFloat? = nil) -> CGFloat {
        let extra = extendedResultMetrics(for: width, maxBarHeight: maxHeight ?? maximumHeight).visible
        return CalculatorPanel.barHeight + (extra > 0 ? extra + 8 : 0)
    }

    private func singleRowResultWidth(for width: CGFloat) -> CGFloat {
        min(260, floor(width * 0.22))
    }

    private func extendedResultWidth(for width: CGFloat) -> CGFloat {
        max(1, round(width * 0.8675) - 50)
    }

    private func extendedResultMetrics(for width: CGFloat, maxBarHeight: CGFloat) -> (visible: CGFloat, content: CGFloat) {
        guard width > 0, !result.isHidden, !result.stringValue.isEmpty,
              let cell = result.cell, let font = result.font else { return (0, 0) }
        let textWidth = (result.stringValue as NSString).size(withAttributes: [.font: font]).width
        guard ceil(textWidth) + 6 > singleRowResultWidth(for: width) else { return (0, 0) }

        let baseWidth = extendedResultWidth(for: width)
        let rawContent = ceil(cell.cellSize(forBounds: NSRect(x: 0, y: 0, width: baseWidth, height: .greatestFiniteMagnitude)).height)
        let maxExtended = max(0, maxBarHeight - CalculatorPanel.barHeight - 8)
        guard rawContent > maxExtended else { return (rawContent, rawContent) }

        let scrollerWidth = resultScroll.scrollerStyle == .legacy
            ? NSScroller.scrollerWidth(for: .regular, scrollerStyle: .legacy) : 0
        let scrollWidth = max(1, baseWidth - scrollerWidth)
        let content = scrollerWidth > 0
            ? ceil(cell.cellSize(forBounds: NSRect(x: 0, y: 0, width: scrollWidth, height: .greatestFiniteMagnitude)).height)
            : rawContent
        return (maxExtended, content)
    }

    private func centeredFrame(for field: NSTextField, x: CGFloat, y: CGFloat, width: CGFloat) -> NSRect {
        let height = ceil(field.intrinsicContentSize.height)
        return NSRect(x: round(x), y: round(y - height / 2), width: round(width), height: height)
    }

    func showResult(_ text: String, errorDetail: String? = nil, preservingResult: Bool = false) {
        let isError = errorDetail != nil
        let didChangeResult = !isError && result.stringValue != text
        if !isError { result.stringValue = text }
        // Keep the last valid result's space while the user edits the expression.
        result.isHidden = isError && !preservingResult
        resultScroll.isHidden = result.isHidden
        result.toolTip = result.isHidden ? nil : result.stringValue
        copyButton.isEnabled = !isError
        if didChangeResult {
            resultScroll.contentView.scroll(to: .zero)
            resultScroll.reflectScrolledClipView(resultScroll.contentView)
        }
        showFeedback(isError ? text : nil, errorDetail: errorDetail)
    }

    func showCopyConfirmation(_ visible: Bool) {
        showFeedback(visible ? L10n.text("Copied!") : nil)
    }

    private func showFeedback(_ text: String?, errorDetail: String? = nil) {
        feedback.stringValue = text ?? ""
        feedback.toolTip = errorDetail
        feedback.textColor = errorDetail == nil ? result.textColor : .systemRed
        feedback.isHidden = text == nil
        needsLayout = true
    }
}

private final class FlippedResultDocumentView: NSView {
    override var isFlipped: Bool { true }
}
