import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_INFO } from '../../core/data/site-info';
import { ServiceItem } from '../../core/models/service.model';
import { ContactCardComponent } from '../../shared/components/contact-card/contact-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, RouterLink, SectionHeaderComponent, ContactCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly siteInfo = SITE_INFO;

  protected readonly services: ServiceItem[] = [
    {
      id: 'separazione',
      title: 'Separazione consensuale e giudiziale',
      description:
        'Assistenza completa per separazioni consensuali o giudiziali, con attenzione ai tempi e alle tutele per i figli.',
    },
    {
      id: 'divorzio',
      title: 'Divorzio',
      description:
        'Supporto nella definizione degli accordi o nella gestione della fase contenziosa, con soluzioni sostenibili.',
    },
    {
      id: 'affidamento',
      title: 'Affidamento e collocamento dei figli',
      description:
        'Tutela dell’interesse dei minori, definizione dei tempi di frequentazione e responsabilità genitoriali.',
    },
    {
      id: 'mantenimento',
      title: 'Assegno di mantenimento per coniuge e figli',
      description:
        'Valutazioni e richieste equilibrate per garantire stabilità economica dopo la separazione.',
    },
    {
      id: 'unioni',
      title: 'Coppie di fatto e unioni civili',
      description:
        'Regolamentazione dei rapporti patrimoniali e personali per coppie non sposate o in unione civile.',
    },
    {
      id: 'modifica',
      title: 'Modifica delle condizioni',
      description:
        'Adeguamento delle condizioni di separazione o divorzio in caso di cambiamenti familiari o economici.',
    },
  ];

  protected readonly whyChoose = [
    'Specializzazione esclusiva nel diritto di famiglia.',
    'Approccio umano, empatico e riservato.',
    'Chiarezza dei costi con preventivi personalizzati.',
    'Strategie mirate a soluzioni rapide e sostenibili.',
    'Aggiornamenti costanti durante ogni fase.',
  ];

  protected readonly methodSteps = [
    'Primo contatto e ascolto dedicato.',
    'Analisi della situazione e dei documenti.',
    'Proposta di strategia con preventivo chiaro.',
    'Gestione della pratica e aggiornamenti costanti.',
  ];

  protected readonly testimonials = [
    {
      quote:
        '“Mi sono sentita ascoltata e guidata con grande professionalità durante tutto il percorso.”',
      author: 'Cliente, separazione consensuale',
    },
    {
      quote:
        '“Chiarezza, tempi rapidi e tanta umanità. Un supporto prezioso in un momento difficile.”',
      author: 'Cliente, affidamento figli',
    },
  ];
}
