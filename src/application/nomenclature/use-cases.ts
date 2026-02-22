import { CreateNomenclatureDTO } from "./dto";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { NomenclatureRepository } from "@/domain/nomenclature/nomenclature.repository";

export async function listNomenclature(repo: NomenclatureRepository) {
  return repo.list();
}

export async function createNomenclature(
  repo: NomenclatureRepository,
  dto: CreateNomenclatureDTO
): Promise<Nomenclature> {
  return repo.create(dto);
}