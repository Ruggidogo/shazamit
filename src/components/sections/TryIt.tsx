import { ChapterMark } from '../ui/ChapterMark';
import { LiveDocument } from './LiveDocument';

/** Sezione 01: il visitatore prova da sé il documento che si rigenera. */
export function TryIt() {
  return (
    <section id="prova" aria-labelledby="prova-title" className="section-y bg-canvas">
      <div className="container-site">
        <ChapterMark n="01" label="Provatelo" className="mb-10" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="prova-title" className="text-h2 text-fg lg:col-span-7">
            Cambiate un dato, guardate la pagina.
          </h2>
          <p className="text-body-lg text-fg-muted lg:col-span-5">
            È lo stesso principio dei nostri software: a sinistra i dati, come arrivano dal gestionale; a destra il documento
            finito, in qualsiasi lingua e canale.
          </p>
        </div>
        <div className="mt-12">
          <LiveDocument />
        </div>
      </div>
    </section>
  );
}
