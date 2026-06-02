import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ControleEditoraService {
  editoras = [
    { codEditora: 1, nome: 'Alta Books' },
    { codEditora: 2, nome: 'Novatec' },
    { codEditora: 3, nome: 'Saraiva' },
  ];

  getEditoras() {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    const editora = this.editoras.filter((e) => e.codEditora === codEditora)[0];
    return editora ? editora.nome : '';
  }
}
