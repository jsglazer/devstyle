import Foundation

/// Text that must stay readable on a background (`contrast` in tokens.json). Names are tokens without `--ds-`.
public struct DSContrastRule: Sendable, Hashable {
    public let text: String
    public let on: String
    /// WCAG 2 ratio, e.g. 4.5 for 4.5:1.
    public let minimum: Double

    public init(text: String, on: String, minimum: Double) {
        self.text = text
        self.on = on
        self.minimum = minimum
    }
}

public extension DSColor {
    /// WCAG 2 relative luminance at 8 bits per channel. Alpha is ignored, as in scripts/check.mjs.
    var luminance: Double {
        func linear(_ c: Double) -> Double {
            let s = (min(max(c, 0), 1) * 255).rounded() / 255
            return s <= 0.03928 ? s / 12.92 : pow((s + 0.055) / 1.055, 2.4)
        }
        return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue)
    }

    /// WCAG 2 contrast ratio, 1 to 21.
    func contrast(with other: DSColor) -> Double {
        let (a, b) = (luminance, other.luminance)
        return (max(a, b) + 0.05) / (min(a, b) + 0.05)
    }
}

public struct DSContrastProblem: Sendable, Hashable {
    public let rule: DSContrastRule
    public let ratio: Double
}

public enum DSContrast {
    /// Every rule these values break, in contract order: the same verdict as scripts/check.mjs.
    public static func problems(in values: [String: DSValue]) -> [DSContrastProblem] {
        DSGenerated.contrastRules.compactMap { rule in
            guard case .color(let text)? = values[rule.text], case .color(let back)? = values[rule.on] else { return nil }
            let ratio = text.contrast(with: back)
            return ratio < rule.minimum ? DSContrastProblem(rule: rule, ratio: ratio) : nil
        }
    }
}
