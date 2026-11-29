import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { SeoMetadataService } from '../shared/service/seo-metadata.service';

@Component({
  selector: 'app-imprint',
  standalone: true,
  imports: [TranslateModule, CommonModule, RouterModule],
  templateUrl: './imprint.component.html',
  styleUrl: './imprint.component.scss'
})
export class ImprintComponent implements OnInit, OnDestroy {
  private readonly seoMetadata = inject(SeoMetadataService);

  ngOnInit(): void {
    this.seoMetadata.updateRouteMetadata(
      'Impressum | Marcus Gühne',
      'Impressum und rechtliche Angaben von Marcus Gühne, Frontend Developer in Oschatz.',
      'https://marcus-guehne.com/imprint',
    );
  }

  ngOnDestroy(): void {
    this.seoMetadata.updateRouteMetadata(
      'Marcus Gühne | Frontend Developer & Web Design Oschatz',
      'Professionelle Frontend-Entwicklung & Webdesign von Marcus Gühne. Experte für Angular, TypeScript & moderne Web-Apps.',
      'https://marcus-guehne.com/',
    );
  }
}