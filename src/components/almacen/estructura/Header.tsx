'use client'

import { useRouter } from "next/navigation";
import { FaHome } from "react-icons/fa";

export default function Header() {
  const router = useRouter();

  const handleClickRedirect = () => {
    router.push("/dashboard/usuarios");  
  }

  return (
    <>
      <header className="w-full py-4 shadow-lg shadow-gray-200">
        <div className="px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <section>
            <h1 className="text-xl font-bold text-white space-y-4">
              Almacén Virtual
            </h1>
            <p className="text-sm">Ordena aquí tus productos como si estuvieras en tu almacén</p>
          </section>

          <section>
            <button
              type="button"
              onClick={handleClickRedirect}
              className="bg-red-600 text-sm text-white-main py-2 px-4 rounded-lg flex gap-2 items-center"
            >
              <FaHome size={20} />
              Ir a mi Panel
            </button>
          </section>
        </div>
      </header>
    </>
  )
}