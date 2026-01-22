import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceItem } from '../../core/models/service.model';
import { SITE_INFO } from '../../core/data/site-info';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-aree-di-intervento',
  standalone: true,
  imports: [NgFor, RouterLink, SectionHeaderComponent],
  templateUrl: './aree-di-intervento.component.html',
  styleUrl: './aree-di-intervento.component.scss',
})
export class AreeDiInterventoComponent {
  protected readonly siteInfo = SITE_INFO;

  protected readonly primaryService: ServiceItem = {
    id: 'separazione',
    title: 'Separazione consensuale e giudiziale',
    description:
      'Ti aiuto a scegliere il percorso più adatto, valutando tempi, costi e tutele per i figli. Nella separazione consensuale si lavora su accordi condivisi, mentre in quella giudiziale si tutela la tua posizione in tribunale.',
    bullets: [
      'Quali documenti servono per avviare la separazione?',
      'Quanto tempo richiede una separazione consensuale?',
      'Come si tutelano i figli in caso di conflitto?',
    ],
  };

  protected readonly secondaryServices: ServiceItem[] = [
    {
      id: 'divorzio',
      title: 'Divorzio',
      description:
        'Definizione degli accordi definitivi su figli e aspetti economici, con assistenza sia per la via congiunta che contenziosa.',
      bullets: [
        'Quando è possibile chiedere il divorzio?',
        'Cosa cambia rispetto alla separazione?',
      ],
    },
    {
      id: 'affidamento',
      title: 'Affidamento e collocamento dei figli',
      description:
        'Costruzione di un piano genitoriale equilibrato che salvaguardi l’interesse dei minori.',
      bullets: ['Come viene stabilito l’affidamento?', 'Che cos’è il collocamento prevalente?'],
    },
    {
      id: 'mantenimento',
      title: 'Assegno di mantenimento per coniuge e figli',
      description:
        'Valutazione delle condizioni economiche e definizione di contributi congrui, con attenzione alla sostenibilità.',
      bullets: ['Come si calcola l’assegno di mantenimento?', 'Quando può essere modificato?'],
    },
    {
      id: 'unioni',
      title: 'Regolamentazione coppie di fatto / unioni civili',
      description:
        'Assistenza nella gestione di accordi patrimoniali e personali per coppie non sposate o in unione civile.',
      bullets: [
        'Quali tutele per le coppie di fatto?',
        'Come regolamentare l’affidamento dei figli?',
      ],
    },
    {
      id: 'modifica',
      title: 'Modifica delle condizioni di separazione/divorzio',
      description:
        'Adeguamento degli accordi in caso di cambiamenti lavorativi, familiari o personali.',
      bullets: [
        'Quando si può chiedere una modifica?',
        'Come si dimostra un cambiamento rilevante?',
      ],
    },
  ];
}
