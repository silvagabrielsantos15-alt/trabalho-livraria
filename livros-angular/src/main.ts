import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { App } from './app/app';
import { LivroListaComponent } from './app/livro-lista/livro-lista';
import { LivroDadosComponent } from './app/livro-dados/livro-dados';

bootstrapApplication(App, {
  providers: [
    provideRouter([
      { path: '', redirectTo: 'lista', pathMatch: 'full' },
      { path: 'lista', component: LivroListaComponent },
      { path: 'dados', component: LivroDadosComponent },
    ]),
  ],
});
