
import { Component } from '@angular/core';
import { AgendamentosService } from '../../services/agendamentos.service';
@Component({
  selector: 'app-agendar',
  standalone: true,
  imports: [],
  templateUrl: './agendar.html',
  styleUrl: './agendar.css',
})
export class Agendar {
 constructor(private service: AgendamentosService) {}

  salvar(event: any) {
    event.preventDefault();

    const f = event.target;

    this.service.adicionar({
      nome: f[0].value,
      telefone: f[1].value,
      servico: f[2].value,
      data: f[3].value,
      horario: f[4].value,
      observacoes: f[5].value
    });

    alert('Agendamento salvo!');
    f.reset();
  }
}
