import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SITE_INFO } from '../../core/data/site-info';

interface StepItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-come-lavoro',
  standalone: true,
  imports: [NgFor, RouterLink, SectionHeaderComponent],
  templateUrl: './come-lavoro.component.html',
  styleUrl: './come-lavoro.component.scss',
})
export class ComeLavoroComponent {
  protected readonly siteInfo = SITE_INFO;

  protected readonly steps: StepItem[] = [
    {
      title: 'Primo contatto e ascolto',
      description:
        'Raccogliamo le informazioni essenziali e definiamo le priorità con massima riservatezza.',
    },
    {
      title: 'Analisi della situazione',
      description:
        'Valutiamo documenti, esigenze familiari e possibili scenari per costruire una strategia solida.',
    },
    {
      title: 'Strategia e preventivo',
      description:
        'Proponiamo un percorso chiaro e un preventivo trasparente, condividendo tempi e obiettivi.',
    },
    {
      title: 'Gestione della pratica',
      description: 'Seguiamo la negoziazione o la fase giudiziale con attenzione a ogni dettaglio.',
    },
    {
      title: 'Aggiornamenti costanti',
      description:
        'Resti sempre informato sull’avanzamento, con comunicazioni chiare e tempestive.',
    },
    {
      title: 'Chiusura e follow-up',
      description:
        'Concludiamo la pratica e restiamo disponibili per eventuali aggiornamenti o modifiche.',
    },
  ];
}
