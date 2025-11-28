import React from "react";

const UserUpload: React.FC = () => {
  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-4">
      <h2 className="mb-2 text-lg font-semibold">Фото (опционально)</h2>
      <p className="text-xs text-slate-500">
        Здесь можно добавить загрузку статичного фото, если понадобится.
      </p>
    </div>
  );
};

export default UserUpload;
