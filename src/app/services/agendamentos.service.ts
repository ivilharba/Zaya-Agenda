
import { Injectable, signal } from '@angular/core';

export interface Agendamento {
  nome: string;
  telefone: string;
  servico: string;
  data: string;
  horario: string;
  observacoes: string;
}

@Injectable({
  providedIn: 'root'
})
export class AgendamentosService {

  agendamentos = signal<Agendamento[]>([]);

  adicionar(item: Agendamento) {
    this.agendamentos.update(lista => [...lista, item]);
  }

  remover(index: number) {
    this.agendamentos.update(lista =>
      lista.filter((_, i) => i !== index)
    );
  }
}
