import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './produto-form.component.html',
  styleUrls: ['./produto-form.component.css']
})
export class ProdutoFormComponent implements OnInit {
  form: FormGroup;
  isEdicao = false;
  idProduto: number | null = null;

  constructor(
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      preco: [0, [Validators.required, Validators.min(0)]],
      descricao: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdicao = true;
      this.idProduto = +id;
      this.produtoService.listar().subscribe(produtos => {
        const produto = produtos.find(p => p.id === this.idProduto);
        if (produto) {
          this.form.patchValue(produto);
        }
      });
    }
  }

  salvar() {
    if (this.form.invalid) return;

    const produto = this.form.value;

    if (this.isEdicao && this.idProduto) {
      this.produtoService.atualizar(this.idProduto, produto).subscribe({
        next: () => {
          alert('Produto atualizado com sucesso!');
          this.router.navigate(['/']); // Volta para a lista
        },
        error: (err) => {
          console.error('Erro ao atualizar:', err);
          alert('Erro ao atualizar o produto.');
        }
      });
    } else {
      this.produtoService.criar(produto).subscribe({
        next: () => {
          alert('Produto criado com sucesso!');
          this.router.navigate(['/']);
        },
        error: (err) => alert('Erro ao criar produto.')
      });
    }
  }
}