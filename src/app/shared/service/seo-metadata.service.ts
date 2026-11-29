import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoMetadataService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  public updateRouteMetadata(pageTitle: string, description: string, canonicalUrl: string): void {
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.updateCanonicalLink(canonicalUrl);
  }

  public setDocumentLanguage(languageCode: string): void {
    this.document.documentElement.lang = languageCode;
  }

  private updateCanonicalLink(canonicalUrl: string): void {
    const existing = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const linkElement = existing ?? this.document.createElement('link');
    linkElement.setAttribute('rel', 'canonical');
    linkElement.setAttribute('href', canonicalUrl);
    if (!existing) this.document.head.appendChild(linkElement);
  }
}
