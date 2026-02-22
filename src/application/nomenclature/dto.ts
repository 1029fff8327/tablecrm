import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";

export type CreateNomenclatureDTO = Omit<Nomenclature, "id">;