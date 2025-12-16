import { Routes } from '@angular/router';
import {MainLayoutComponent} from '../layout/main-layout/main-layout.component';
import {HomeComponent} from '../pages/home/home.component';
import {TestComponent} from '../pages/test/test.component';
import {ErrorComponent} from '../pages/error/error.component';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: '',
    pathMatch: 'prefix',
    component: MainLayoutComponent,
    children: [
      {
        path: 'home',
        component: HomeComponent,
        data: {
          breadcrumb: '首页'
        }
      },
      {
        path: 'test',
        component: TestComponent,
        data: {
          breadcrumb: '测试'
        }
      },
      {
        path: 'error/:errorCode',
        component: ErrorComponent,
        data: {
          breadcrumb: '错误'
        }
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'error/404',
  },
];
