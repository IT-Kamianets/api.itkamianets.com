import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogApis, STATUS_LABELS } from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './apis.component.html',
})
export class ApisComponent {
	protected readonly apis = catalogApis;
	protected readonly statusLabels = STATUS_LABELS;
}
