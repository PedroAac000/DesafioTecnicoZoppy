import { Test, TestingModule } from '@nestjs/testing';
import { ProdutosService } from './produtos.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Produto } from './entities/produto.entity';

const mockProdutoRepository = {
  find: jest.fn().mockResolvedValue([
    { id: 1, nome: 'Teste', preco: 10, descricao: 'Desc' }
  ]),
  save: jest.fn().mockImplementation((dto) => {
    return Promise.resolve({ id: Date.now(), ...dto });
  }),
  findOneBy: jest.fn().mockResolvedValue({ id: 1, nome: 'Teste' }),
  update: jest.fn().mockResolvedValue({ affected: 1 }),
  delete: jest.fn().mockResolvedValue({ affected: 1 }),
};

describe('ProdutosService', () => {
  let service: ProdutosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProdutosService,
        {
          provide: getRepositoryToken(Produto),
          useValue: mockProdutoRepository,
        },
      ],
    }).compile();

    service = module.get<ProdutosService>(ProdutosService);
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('deve retornar uma lista de produtos', async () => {
    const result = await service.findAll();
    expect(result).toHaveLength(1);
    expect(result[0].nome).toBe('Teste');
    expect(mockProdutoRepository.find).toHaveBeenCalled();
  });

  it('deve criar um novo produto', async () => {
    const dto = { nome: 'Novo', preco: 50, descricao: 'Novo Desc' };
    const result = await service.create(dto);
    
    expect(result).toHaveProperty('id');
    expect(result.nome).toBe('Novo');
    expect(mockProdutoRepository.save).toHaveBeenCalled();
  });
});