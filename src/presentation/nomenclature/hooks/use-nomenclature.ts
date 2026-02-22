"use client";

import {
  createNomenclature,
  listNomenclature,
} from "@/application/nomenclature/use-cases";
import { useEffect, useMemo, useState } from "react";

import { CreateNomenclatureDTO } from "@/application/nomenclature/dto";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { TableCrmNomenclatureRepository } from "@/infrastructure/nomenclature/tablecrm-nomenclature.repository";
import { toast } from "sonner";

export function useNomenclature() {
  const repo = useMemo(() => new TableCrmNomenclatureRepository(), []);
  const [items, setItems] = useState<Nomenclature[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const list = await listNomenclature(repo);
      setItems(list);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function create(dto: CreateNomenclatureDTO) {
    try {
      const created = await createNomenclature(repo, dto);
      setItems((prev) => [created, ...prev]);
      toast.success("Номенклатура создана");
      return { ok: true as const };
    } catch (e: any) {
      toast.error(e?.message ?? "Ошибка создания");
      return { ok: false as const, error: e?.message ?? "Ошибка" };
    }
  }

  function removeLocal(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function removeByTarget(target: Nomenclature) {
    setItems((prev) =>
      prev.filter((it) => {
        const sameById =
          target.id != null && it.id != null && String(it.id) === String(target.id);
        const sameByRef = it === target;
        return !(sameById || sameByRef);
      })
    );
  }

  function updateLocal(index: number, patch: Partial<Nomenclature>) {
    setItems((prev) =>
      prev.map((it, i) => (i === index ? { ...it, ...patch } : it))
    );
  }

  function updateByTarget(target: Nomenclature, patch: Partial<Nomenclature>) {
    setItems((prev) =>
      prev.map((it) => {
        const sameById =
          target.id != null && it.id != null && String(it.id) === String(target.id);
        const sameByRef = it === target;
        return sameById || sameByRef ? { ...it, ...patch } : it;
      })
    );
  }

  function setImageLocal(target: Nomenclature, imageDataUrl: string) {
    setItems((prev) =>
      prev.map((it) => {
        const sameById =
          target.id != null && it.id != null && String(it.id) === String(target.id);
        const sameByRef = it === target;
        return sameById || sameByRef ? { ...it, imageDataUrl } : it;
      })
    );
  }

  return {
    items,
    loading,
    create,
    reload: load,

    removeLocal,
    updateLocal,

    removeByTarget, 
    updateByTarget, 
    setImageLocal,
  };
}