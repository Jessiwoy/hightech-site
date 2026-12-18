import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { pageTranslator } from '../../core/i18n/page-language';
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
  protected readonly t = pageTranslator();
  protected readonly contactHref = inject(ActivatedRoute).snapshot.data['english'] ? '/en/contact' : '/pt/contato';
  protected readonly services: ServiceOffer[] = [
    {
      number: '01',
      title: this.t("Desenvolvimento sob medida"),
      description: this.t("Criamos sistemas, aplicações e produtos digitais sob medida para as necessidades reais do seu negócio — da ideia inicial à entrega de uma solução funcional, bem estruturada e preparada para evoluir."),
      includes: [
        this.t("Sistemas web e aplicações personalizadas"),
        this.t("MVPs e produtos digitais"),
        this.t("Dashboards e áreas administrativas"),
        this.t("Funcionalidades específicas"),
        this.t("Soluções alinhadas aos processos da empresa"),
      ],
    },
    {
      number: '02',
      title: this.t("Modernização e evolução de sistemas"),
      description: this.t("Modernizamos sistemas existentes, corrigimos limitações técnicas e implementamos melhorias para que sua tecnologia acompanhe o crescimento do negócio sem precisar começar tudo do zero."),
      includes: [
        this.t("Evolução de sistemas legados"),
        this.t("Refatoração e melhoria de código"),
        this.t("Atualização de funcionalidades"),
        this.t("Correção de problemas técnicos"),
        this.t("Desempenho, segurança e usabilidade"),
      ],
    },
    {
      number: '03',
      title: this.t("Integrações e produtos digitais"),
      description: this.t("Conectamos sistemas, APIs e dados para simplificar processos, reduzir tarefas manuais e transformar ideias em produtos digitais funcionais e bem estruturados."),
      includes: [
        this.t("Integrações entre sistemas"),
        this.t("Desenvolvimento e consumo de APIs"),
        this.t("Webhooks e automações de fluxo"),
        this.t("Integrações com serviços externos"),
        this.t("Dashboards e produtos digitais conectados"),
      ],
    },
    {
      number: '04',
      title: this.t("Consultoria em arquitetura e tecnologia"),
      description: this.t("Apoiamos decisões técnicas importantes com uma visão prática de arquitetura, desenvolvimento e evolução de software — ajudando sua empresa a escolher caminhos mais seguros, sustentáveis e adequados ao negócio."),
      includes: [
        this.t("Avaliação de arquitetura existente"),
        this.t("Direcionamento para novos projetos"),
        this.t("Escolha e revisão de tecnologias"),
        this.t("Identificação de riscos técnicos"),
        this.t("Planejamento de evolução e modernização"),
      ],
    },
    {
      number: '05',
      title: this.t("Manutenção e melhorias contínuas"),
      description: this.t("Mantemos seus sistemas funcionando, seguros e em evolução, com correções, ajustes e melhorias conforme as necessidades do negócio e o escopo definido para cada projeto."),
      includes: [
        this.t("Correções e ajustes"),
        this.t("Melhorias evolutivas"),
        this.t("Atualizações técnicas"),
        this.t("Acompanhamento de sistemas entregues"),
        this.t("Sustentação conforme escopo e capacidade definidos"),
      ],
    },
  ];
}
