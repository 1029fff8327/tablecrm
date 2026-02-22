import { Nomenclature } from "./nomenclature.entity";

export interface NomenclatureRepository {
  list(): Promise<Nomenclature[]>;
  create(input: Nomenclature): Promise<Nomenclature>;
}