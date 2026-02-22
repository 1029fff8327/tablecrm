"use client";

export function AppShell(props: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="w-full p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-xl font-semibold">Номенклатура</div>
            <div className="text-sm text-muted-foreground">
              Модуль создания карточки товара (TableCRM test)
            </div>
          </div>
        </div>

        {props.children}
      </div>
    </div>
  );
}