import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Livro } from '../livro';
import { ControleLivrosService } from '../controle-livros';
import { ControleEditoraService } from '../controle-editora';

@Component({
  selector: 'app-livro-dados',
  templateUrl: './livro-dados.html',
  styleUrl: './livro-dados.css',
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class LivroDadosComponent {
  titulo = '';
  resumo = '';
  autores = '';
  codEditora = 1;

  editoras: any[];

  constructor(
    private controleLivros: ControleLivrosService,
    private controleEditora: ControleEditoraService,
    private router: Router,
  ) {
    this.editoras = this.controleEditora.getEditoras();
  }

  incluir(): void {
    const livro = new Livro(
      '',
      Number(this.codEditora),
      this.titulo,
      this.resumo,
      this.autores.split('\n'),
    );

    this.controleLivros.incluir(livro).then(() => {
      this.router.navigateByUrl('/lista');
    });
  }
}
