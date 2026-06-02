import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Livro } from '../livro';
import { ControleLivrosService } from '../controle-livros';
import { ControleEditoraService } from '../controle-editora';

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.html',
  styleUrl: './livro-lista.css',
  standalone: true,
  imports: [CommonModule],
})
export class LivroListaComponent implements OnInit {
  livros: Livro[] = [];

  constructor(
    private controleLivros: ControleLivrosService,
    private controleEditora: ControleEditoraService,
  ) {}

  ngOnInit(): void {
    this.carregarLivros();
  }

  carregarLivros(): void {
    this.controleLivros.obterLivros().then((resultado) => {
      this.livros = resultado;
    });
  }

  excluir(codigo: string): void {
    this.controleLivros.excluir(codigo).then(() => {
      this.carregarLivros();
    });
  }

  getNomeEditora(codEditora: number): string {
    return this.controleEditora.getNomeEditora(codEditora);
  }
}
