
import '@xyflow/react/dist/style.css';
import AlmacenBody from '@/components/react-flow/AlmacenBody';
import Header from '@/components/almacen/estructura/Header';
import Aside from '@/components/almacen/estructura/Aside';
import './almacen.css';

export default async function AlmacenPage() {
  return (
    <div className='w-full bg-slate-100 h-auto flex'>
      <aside>
        <Aside />
      </aside>
      <main className='w-full'>
        <Header />
        <AlmacenBody />
      </main>
    </div>
  );
}