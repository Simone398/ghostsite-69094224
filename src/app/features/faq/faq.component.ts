import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqCategory } from '../../core/models/faq.model';
import { AccordionComponent } from '../../shared/components/accordion/accordion.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [NgFor, RouterLink, AccordionComponent, SectionHeaderComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  protected readonly categories: FaqCategory[] = [
    {
      id: 'separazione',
      title: 'Separazione e divorzio',
      items: [
        {
          id: 'separazione-consensuale',
          question: 'Qual è la differenza tra separazione consensuale e giudiziale?',
          answer:
            'La separazione consensuale prevede un accordo tra i coniugi, mentre la giudiziale richiede una decisione del tribunale quando non si trova un’intesa.',
        },
        {
          id: 'durata-separazione',
          question: 'Quanto dura in media una separazione?',
          answer:
            'I tempi dipendono dalla complessità e dal livello di accordo. Una separazione consensuale può chiudersi in pochi mesi.',
        },
      ],
    },
    {
      id: 'figli',
      title: 'Figli e affidamento',
      items: [
        {
          id: 'affidamento-figli',
          question: 'Come viene deciso l’affidamento dei figli?',
          answer:
            'Il giudice valuta il superiore interesse dei minori, privilegiando soluzioni che garantiscano stabilità e continuità affettiva.',
        },
        {
          id: 'collocamento',
          question: 'Che cos’è il collocamento prevalente?',
          answer:
            'È la scelta del domicilio principale dei figli presso uno dei genitori, mantenendo l’affidamento condiviso.',
        },
      ],
    },
    {
      id: 'mantenimento',
      title: 'Assegno di mantenimento',
      items: [
        {
          id: 'calcolo-assegno',
          question: 'Come si calcola l’assegno di mantenimento?',
          answer:
            'Si valutano redditi, esigenze dei figli, tempi di permanenza con ciascun genitore e standard di vita precedente.',
        },
      ],
    },
    {
      id: 'costi',
      title: 'Modalità di lavoro e costi',
      items: [
        {
          id: 'primo-incontro',
          question: 'Come si svolge il primo incontro?',
          answer:
            'È un colloquio di ascolto e analisi, utile per chiarire obiettivi e capire il percorso più adatto.',
        },
        {
          id: 'compensi',
          question: 'Come vengono determinati i compensi?',
          answer:
            'I compensi dipendono dalla complessità del caso e vengono comunicati in modo trasparente tramite preventivo.',
        },
      ],
    },
  ];
}
