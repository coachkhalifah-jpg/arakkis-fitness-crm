declare module "gsap/SplitText" {
  export class SplitText {
    elements: Element[];
    words: Element[];
    chars: Element[];
    lines: Element[];
    constructor(target: unknown, vars?: Record<string, unknown>);
    revert(): void;
    static create(
      target: unknown,
      vars?: Record<string, unknown> & {
        onSplit?: (self: SplitText) => void;
      },
    ): SplitText;
  }
  export default SplitText;
}
