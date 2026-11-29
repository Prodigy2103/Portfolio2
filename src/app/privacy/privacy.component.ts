import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { SeoMetadataService } from '../shared/service/seo-metadata.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [TranslateModule, CommonModule, RouterModule],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent implements OnInit, OnDestroy {
  private readonly seoMetadata = inject(SeoMetadataService);

  ngOnInit(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.seoMetadata.updateRouteMetadata(
      'Datenschutz | Marcus Gühne',
      'Datenschutzerklärung des Portfolios von Marcus Gühne gemäß DSGVO.',
      'https://marcus-guehne.com/privacy',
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