import { Routes } from "@angular/router";

export const Head_Admin_Routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./head-admin/head-admin.component').then(m => m.HeadAdminComponent),
        children: [
            {
                path: '',
                redirectTo: 'DashBoard',
                pathMatch: "full"
            },
            {
                path: 'Add_Hospital',
                loadComponent: () => import('./head-admin/Components/add-hospital/add-hospital.component').then(m => m.AddHospitalComponent)
            }
            ,
            {
                path: 'DashBoard',
                loadComponent: () => import('./head-admin/Components/dash-board/dash-board.component').then(m => m.DashBoardComponent)
            },
            {
                path: 'Department',
                loadComponent: () => import('./head-admin/Components/department-hospital/department-hospital.component').then(m => m.DepartmentHospitalComponent)
            },
            {
                path: 'Staff',
                loadComponent: () => import('./head-admin/Components/doctor-staff-component/doctor-staff-component.component').then(m => m.DoctorStaffComponentComponent)
            },
            {
                path: 'Admin',
                loadComponent: () => import('./head-admin/Components/hospital-admin/hospital-admin.component').then(m => m.HospitalAdminComponent)
            },
            {
                path: 'Hospital_List',
                loadComponent: () => import('./head-admin/Components/hospital-list/hospital-list.component').then(m => m.HospitalListComponent)
            },
            {
                path: 'Hospital_Setting',
                loadComponent: () => import('./head-admin/Components/hospital-setting/hospital-setting.component').then(m => m.HospitalSettingComponent)
            }
        ]
    }




]