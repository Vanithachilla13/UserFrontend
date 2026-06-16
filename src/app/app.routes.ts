import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Login } from './login/login';
import { ShowUsers } from './show-users/show-users';
import { AddRentalapplication } from './add-rentalapplication/add-rentalapplication';
import { AddProperty } from './add-property/add-property';
import { ViewProperty } from './view-property/view-property';
import { ViewRentalapplication } from './view-rentalapplication/view-rentalapplication';
import { UpdateUser } from './update-user/update-user';
import { UpdateApplication } from './update-application/update-application';
import { DeleteApplication } from './delete-application/delete-application';

export const routes: Routes = [
    {path:"register", component:Register},
    {path:"login", component:Login},
    {path:"show-users",component:ShowUsers},
    {path:"update-user",component:UpdateUser},
    {path:"add-property",component:AddProperty},
    {path:"view-property",component:ViewProperty},
    {path:"add-rentalapplication",component:AddRentalapplication},
    {path:"view-yourapplication",component:ViewRentalapplication},
    {path:"update-application",component:UpdateApplication},
    {path:"delete-application",component:DeleteApplication}

    
];
