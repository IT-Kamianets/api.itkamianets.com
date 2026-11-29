import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catalogApis, findConstructor, repoUrl } from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './constructor-detail.component.html',
})
export class ConstructorDetailComponent {
	protected readonly item = findConstructor(
		inject(ActivatedRoute).snapshot.data['slug'] as string,
	)!;
	protected readonly repo = repoUrl(this.item.repo);
	/** APIs built from this starter; each links to its page. */
	protected readonly builtWith = catalogApis
		.filter((api) => api.constructorSlug === this.item.slug)
		.map((api) => ({ name: api.name, slug: api.slug }));
	protected readonly generated = this.item.generated.join('\n');
}
