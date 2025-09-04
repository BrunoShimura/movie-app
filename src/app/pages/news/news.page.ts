import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';

@Component({
    selector: 'app-news',
    templateUrl: './news.page.html',
    styleUrls: ['./news.page.scss'],
    imports: [IonHeader, IonToolbar, IonTitle, IonContent]
})
export class NewsPage {

    constructor() { }

}
