import { Component, OnInit, ViewChild } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendar, calendarOutline, gameController, gameControllerOutline, home, homeOutline, people, peopleOutline } from 'ionicons/icons';

@Component({
    selector: 'app-tabs',
    templateUrl: './tabs.page.html',
    styleUrls: ['./tabs.page.scss'],
    imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel]
})
export class TabsPage {
    @ViewChild(IonTabs) tabs?: IonTabs;
    constructor() { 
        addIcons({
            home,
            homeOutline,
            calendar,
            calendarOutline,
            gameController,
            gameControllerOutline,
            people,
            peopleOutline
        })
    }
}
