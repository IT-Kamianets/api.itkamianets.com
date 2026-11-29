import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
	catalogApis,
	catalogConstructors,
	catalogPackages,
	findPackage,
	GITHUB_ORG_URL,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './landing.component.html',
})
export class LandingComponent {
	protected readonly packages = catalogPackages;
	protected readonly apis = catalogApis;
	protected readonly constructors = catalogConstructors;
	protected readonly orgUrl = GITHUB_ORG_URL;
	protected readonly moduleExample = findPackage('waw-sem')!.example;

	/** The routes waw-sem generates for a module that declares `crud` in its module.json. */
	protected readonly session = `/api/<name>/create
/api/<name>/get
/api/<name>/fetch
/api/<name>/update
/api/<name>/unique
/api/<name>/delete`;
}
