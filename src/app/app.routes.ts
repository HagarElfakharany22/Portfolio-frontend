import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Services } from './layout/services/services';
import { Projects } from './layout/projects/projects';
import { Contacts } from './layout/contacts/contacts';
import { Skills } from './layout/skills/skills';
import { Dashboard } from './dashboard/dashboard';
import { Homedash } from './dashboard/homedash/homedash';
import { Servicesdash } from './dashboard/servicesdash/servicesdash';
import { Projectsdash } from './dashboard/projectsdash/projectsdash';
import { Contactsdash } from './dashboard/contactsdash/contactsdash';
import { Skillsdash } from './dashboard/skillsdash/skillsdash';

export const routes: Routes = [
    {path:'', component:Layout, children:[
        {path:'',component:Home},
        {path:'home',component:Home},
        {path:'services',component:Services},
        {path:'projects',component:Projects},
        {path:'contact',component:Contacts},
        {path:'skills',component:Skills}
    ]},
     {path:'dashboard', component:Dashboard, children:[
        {path:'',component:Dashboard},
        {path:'home',component:Homedash},
        {path:'services',component:Servicesdash},
        {path:'projects',component:Projectsdash},
        {path:'contact',component:Contactsdash},
        {path:'skills',component:Skillsdash}
    ]}

];
