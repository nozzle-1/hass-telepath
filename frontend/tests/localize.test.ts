import { describe, it, expect } from "vitest";
import { language, translate } from "../src/localize";
import en from "../src/translations/en.json";
import fr from "../src/translations/fr.json";
import { chartOptions } from "../src/statistics-engine";
import type { PulseStatistics } from "../src/telepath-panel";

describe("localization", () => {
  it("keeps both dictionaries complete with matching interpolation variables", () => {
    expect(Object.keys(fr).sort()).toEqual(Object.keys(en).sort());
    for (const key of Object.keys(en)) {
      const variables = (value: string) => [...value.matchAll(/\{\w+\}/g)].map(match => match[0]).sort();
      expect(variables(fr[key as keyof typeof fr])).toEqual(variables(key));
    }
  });
  it("normalizes languages and interpolates values without interpreting their contents", () => {
    expect(language("fr_FR")).toBe("fr");
    expect(language("en-GB")).toBe("en");
    expect(language("es")).toBe("en");
    expect(translate("fr", "Edit: {name}", { name: "<script>{name}</script>" }))
      .toBe("Modifier : <script>{name}</script>");
  });
  it("localizes chart series and weekdays without modifying historical labels", () => {
    const data = { daily: [], signals: [{ label: "Mon signal", version: 1, count: 1 }] } as unknown as PulseStatistics;
    const english = chartOptions(data, "red", "en") as any[];
    const french = chartOptions(data, "red", "fr") as any[];
    expect(english[0].series[0].name).toBe("Emissions");
    expect(french[0].series[0].name).toBe("Émissions");
    expect(english[2].yAxis.data[0]).toBe("Mon");
    expect(french[2].yAxis.data[0]).toBe("lun.");
    expect(english[1].yAxis.data).toEqual(french[1].yAxis.data);
  });
});
