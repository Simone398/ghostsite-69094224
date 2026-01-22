import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    data: {
      seo: {
        title: 'Avvocato diritto di famiglia | Studio Legale Avv. Laura Bianchi',
        description:
          'Assistenza legale in separazioni, divorzi e affidamento figli. Studio legale di diritto di famiglia con consulenze in tutta Italia.',
      },
    },
  },
  {
    path: 'avvocato-studio',
    loadComponent: () =>
      import('./features/avvocato-studio/avvocato-studio.component').then(
        (m) => m.AvvocatoStudioComponent,
      ),
    data: {
      seo: {
        title: 'Avvocato diritto di famiglia - Studio e biografia | Avv. Bianchi',
        description:
          'Conosci l’avvocato e lo studio legale specializzato in diritto di famiglia, con un approccio empatico e trasparente.',
      },
    },
  },
  {
    path: 'aree-di-intervento',
    loadComponent: () =>
      import('./features/aree-di-intervento/aree-di-intervento.component').then(
        (m) => m.AreeDiInterventoComponent,
      ),
    data: {
      seo: {
        title: 'Aree di intervento | Separazioni, divorzi e affidamento figli',
        description:
          'Approfondisci le aree di intervento dello studio legale: separazione, divorzio, affidamento, mantenimento e unioni civili.',
      },
    },
  },
  {
    path: 'come-lavoro',
    loadComponent: () =>
      import('./features/come-lavoro/come-lavoro.component').then((m) => m.ComeLavoroComponent),
    data: {
      seo: {
        title: 'Metodo di lavoro | Avvocato diritto di famiglia',
        description:
          'Un metodo chiaro e trasparente per accompagnarti nella separazione o nel divorzio: ascolto, strategia e aggiornamenti costanti.',
      },
    },
  },
  {
    path: 'faq',
    loadComponent: () => import('./features/faq/faq.component').then((m) => m.FaqComponent),
    data: {
      seo: {
        title: 'FAQ separazione e divorzio | Studio Legale Avv. Bianchi',
        description:
          'Risposte alle domande più frequenti su separazione, divorzio, affidamento dei figli e costi.',
      },
    },
  },
  {
    path: 'contatti',
    loadComponent: () =>
      import('./features/contatti/contatti.component').then((m) => m.ContattiComponent),
    data: {
      seo: {
        title: 'Contatti | Avvocato diritto di famiglia in Italia',
        description:
          'Contatta lo studio legale per una consulenza in diritto di famiglia: telefono, email, WhatsApp e modulo online.',
      },
    },
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./features/legal/privacy-policy.component').then((m) => m.PrivacyPolicyComponent),
    data: {
      seo: {
        title: 'Privacy Policy | Studio Legale Avv. Bianchi',
        description:
          'Informativa privacy (placeholder) del sito dello studio legale specializzato in diritto di famiglia.',
      },
    },
  },
  {
    path: 'cookie-policy',
    loadComponent: () =>
      import('./features/legal/cookie-policy.component').then((m) => m.CookiePolicyComponent),
    data: {
      seo: {
        title: 'Cookie Policy | Studio Legale Avv. Bianchi',
        description:
          'Informativa cookie (placeholder) del sito dello studio legale specializzato in diritto di famiglia.',
      },
    },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    data: {
      seo: {
        title: 'Pagina non trovata | Studio Legale Avv. Bianchi',
        description: 'La pagina richiesta non è disponibile. Torna alla Home.',
      },
    },
  },
];
