// import { isPaired } from './matching-brackets';
const {
  isPaired,
  wordCount,
  cleanNote,
} = require("../../../routes/exports/cleannote");

describe("Matching Brackets", () => {
  it("paired square brackets", () => {
    expect(isPaired("[]")).toEqual(true);
  });
  it("empty string", () => {
    expect(isPaired("")).toEqual(true);
  });
  it("unpaired brackets", () => {
    expect(isPaired("[[")).toEqual(false);
  });
  it("wrong ordered brackets", () => {
    expect(isPaired("}{")).toEqual(false);
  });
  it("wrong closing bracket", () => {
    expect(isPaired("{]")).toEqual(false);
  });
  it("paired with whitespace", () => {
    expect(isPaired("{ }")).toEqual(true);
  });
  it("partially paired brackets", () => {
    expect(isPaired("{[])")).toEqual(false);
  });
  it("simple nested brackets", () => {
    expect(isPaired("{[]}")).toEqual(true);
  });
  it("several paired brackets", () => {
    expect(isPaired("{}[]")).toEqual(true);
  });
  it("paired and nested brackets", () => {
    expect(isPaired("([{}({}[])])")).toEqual(true);
  });
  it("unopened closing brackets", () => {
    expect(isPaired("{[)][]}")).toEqual(false);
  });
  it("unpaired and nested brackets", () => {
    expect(isPaired("([{])")).toEqual(false);
  });
  it("paired and wrong nested brackets", () => {
    expect(isPaired("[({]})")).toEqual(false);
  });
  it("paired and incomplete brackets", () => {
    expect(isPaired("{}[")).toEqual(false);
  });
  it("too many closing brackets", () => {
    expect(isPaired("[]]")).toEqual(false);
  });
  it("math expression", () => {
    expect(isPaired("(((185 + 223.85) * 15) - 543)/2")).toEqual(true);
  });
  it("complex latex expression", () => {
    expect(
      isPaired(
        "\\left(\\begin{array}{cc} \\frac{1}{3} & x\\\\ \\mathrm{e}^{x} &... x^2 \\end{array}\\right)",
      ),
    ).toEqual(true);
  });
});

describe("Word Count", () => {
  it("Should easily count a normal sentance", () => {
    const s = "Hello World!";
    expect(wordCount(s)).toEqual(2);
  });
  it("Should account for multiple white spaces", () => {
    const s = "         Hello      World!           ";
    expect(wordCount(s)).toEqual(2);
  });
  it("Should not count puncutation as an individual word", () => {
    const s = "! Hello World ! , - Evan Vang";
    expect(wordCount(s)).toEqual(4);
  });
});

fdescribe("Clean Note", () => {
  it("Should look for three words", () => {
    const s = "Hello World!";

    expect(() => cleanNote(s)).toThrowError("Note must have at least 3 words.");
  });

  it("Should check for proper brackets", () => {
    const s = "(Hello))[World";
    expect(() => cleanNote(s)).toThrowError(
      "Paired brackets are missing or not in the correct order.",
    );
  });

  it('Should pass proper strings', () => {
    const s1 = "Fed Doug at 5PM a nice bowl of food";
    const s2 = "Elena was fed at 4PM (before her usual dinner)";

    expect(cleanNote(s1)).toEqual(true);
    expect(cleanNote(s2)).toEqual(true);
  });
});
