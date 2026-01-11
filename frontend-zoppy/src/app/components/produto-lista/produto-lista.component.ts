import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Produto, ProdutoService } from '../../services/produto.service';


@Component({
  selector: 'app-produto-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produto-lista.component.html',
  styleUrls: ['./produto-lista.component.css']
})
export class ProdutoListaComponent implements OnInit {
  produtos: Produto[] = [];

  constructor(
    private produtoService: ProdutoService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos() {
    this.produtoService.listar().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.cd.detectChanges();
      },
      error: (e) => console.error('Erro ao buscar produtos', e)
    });
  }

  deletar(id: number | undefined) {
    if (id) {
        if(confirm("Tem certeza que deseja excluir este produto?")) {
            this.produtoService.excluir(id).subscribe(() => {
                this.carregarProdutos();
            });
        }
    }
  }
}