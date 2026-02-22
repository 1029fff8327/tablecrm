import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { NomenclatureRepository } from "@/domain/nomenclature/nomenclature.repository";
import { http } from "@/infrastructure/http/http-client";

export class TableCrmNomenclatureRepository implements NomenclatureRepository {
  async list(): Promise<Nomenclature[]> {
    const data = await http<any>("/api/nomenclature", { method: "GET" });

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    if (Array.isArray(data?.data)) return data.data;

    return [];
  }

  async create(input: Nomenclature): Promise<Nomenclature> {
    const data = await http<any>("/api/nomenclature", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (Array.isArray(data)) return data[0] ?? input;
    if (data && typeof data === "object") return data;

    return input;
  }
}