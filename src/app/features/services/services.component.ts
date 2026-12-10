import { Component } from '@angular/core';

interface ServiceOffer {
  number: string;
  title: string;
  description: string;
  includes: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  protected readonly services: ServiceOffer[] = [
    {
      number: '01',
      title: 'Desenvolvimento sob medida',
      description: 'Criamos sistemas, aplicações e produtos digitais sob medida para as necessidades reais do seu negócio — da ideia inicial à entrega de uma solução funcional, bem estruturada e preparada para evoluir.',
      includes: [
        'Sistemas web e aplicações personalizadas',
        'MVPs e produtos digitais',
        'Dashboards e áreas administrativas',
        'Funcionalidades específicas',
        'Soluções alinhadas aos processos da empresa',
      ],
    },
    {
      number: '02',
      title: 'Modernização e evolução de sistemas',
      description: 'Modernizamos sistemas existentes, corrigimos limitações técnicas e implementamos melhorias para que sua tecnologia acompanhe o crescimento do negócio sem precisar começar tudo do zero.',
      includes: [
        'Evolução de sistemas legados',
        'Refatoração e melhoria de código',
        'Atualização de funcionalidades',
        'Correção de problemas técnicos',
        'Desempenho, segurança e usabilidade',
      ],
    },
    {
      number: '03',
      title: 'Integrações e produtos digitais',
      description: 'Conectamos sistemas, APIs e dados para simplificar processos, reduzir tarefas manuais e transformar ideias em produtos digitais funcionais e bem estruturados.',
      includes: [
        'Integrações entre sistemas',
        'Desenvolvimento e consumo de APIs',
        'Webhooks e automações de fluxo',
        'Integrações com serviços externos',
        'Dashboards e produtos digitais conectados',
      ],
    },
    {
      number: '04',
      title: 'Consultoria em arquitetura e tecnologia',
      description: 'Apoiamos decisões técnicas importantes com uma visão prática de arquitetura, desenvolvimento e evolução de software — ajudando sua empresa a escolher caminhos mais seguros, sustentáveis e adequados ao negócio.',
      includes: [
        'Avaliação de arquitetura existente',
        'Direcionamento para novos projetos',
        'Escolha e revisão de tecnologias',
        'Identificação de riscos técnicos',
        'Planejamento de evolução e modernização',
      ],
    },
    {
      number: '05',
      title: 'Manutenção e melhorias contínuas',
      description: 'Mantemos seus sistemas funcionando, seguros e em evolução, com correções, ajustes e melhorias conforme as necessidades do negócio e o escopo definido para cada projeto.',
      includes: [
        'Correções e ajustes',
        'Melhorias evolutivas',
        'Atualizações técnicas',
        'Acompanhamento de sistemas entregues',
        'Sustentação conforme escopo e capacidade definidos',
      ],
    },
  ];
}
