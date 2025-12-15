import { Component, NgZone, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AuthService } from "../services/auth.service";
import { EmployeeService } from "../services/employee.service";
import { ClockService } from "../services/clock.service";
import { ChangeDetectorRef } from '@angular/core';
import { NavigationEnd, Router } from "@angular/router";
import { filter } from "rxjs";



@Component({
  selector: "app-employee-dashboard",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-vh-100">
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container-fluid">
          <a class="navbar-brand fw-bold">Employee Dashboard</a>
          <button class="btn btn-outline-light" (click)="logout()">
            Logout
          </button>
        </div>
      </nav>

      <div class="container py-5">
        <div
          *ngIf="successMessage"
          class="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {{ successMessage }}
          <button
            type="button"
            class="btn-close"
            (click)="successMessage = ''"
          ></button>
        </div>

        <div
          *ngIf="errorMessage"
          class="alert alert-danger alert-dismissible fade show"
          role="alert"
        >
          {{ errorMessage }}
          <button
            type="button"
            class="btn-close"
            (click)="errorMessage = ''"
          ></button>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="card fade-in">
              <div class="card-body text-center p-4">
                <div class="mb-3">
                  <div
                    class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                    style="width: 80px; height: 80px;"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40"
                      height="40"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                      <path
                        d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"
                      />
                    </svg>
                  </div>
                </div>
                <h4 class="fw-bold">{{ employee?.full_name }}</h4>
                <p class="text-muted mb-1">{{ employee?.position }}</p>
                <p class="text-muted">{{ employee?.department }}</p>
              </div>
            </div>
          </div>

          <div class="col-md-8">
            <div class="card fade-in">
              <div class="card-body p-4">
                <h5 class="card-title fw-bold mb-4">Personal Information</h5>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="text-muted small">Email</label>
                    <p class="fw-semibold">{{ employee?.email }}</p>
                  </div>
                  <div class="col-md-6">
                    <label class="text-muted small">Phone</label>
                    <p class="fw-semibold">{{ employee?.phone || "N/A" }}</p>
                  </div>
                  <div class="col-md-6">
                    <label class="text-muted small">Department</label>
                    <p class="fw-semibold">
                      {{ employee?.department || "N/A" }}
                    </p>
                  </div>
                  <div class="col-md-6">
                    <label class="text-muted small">Position</label>
                    <p class="fw-semibold">{{ employee?.position || "N/A" }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row mt-4">
          <div class="col-12">
            <div class="card fade-in">
              <div class="card-body p-4">
                <h5 class="card-title fw-bold mb-4">Clock In/Out</h5>

                <div class="text-center mb-4">
                  <div class="d-inline-block p-4 bg-light rounded-3">
                    <h2 class="mb-0 fw-bold">{{ currentTime }}</h2>
                  </div>
                </div>

                <div class="row g-3 mb-4">
                  <div class="col-md-6">
                    <button
                      class="btn btn-success btn-lg w-100"
                      (click)="clockIn()"
                      [disabled]="isClockedIn || loading"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="me-2"
                        viewBox="0 0 16 16"
                      >
                        <path
                          d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"
                        />
                        <path
                          d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"
                        />
                      </svg>
                      Clock In
                    </button>
                  </div>
                  <div class="col-md-6">
                    <button
                      class="btn btn-danger btn-lg w-100"
                      (click)="clockOut()"
                      [disabled]="!isClockedIn || loading"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor"
                        class="me-2"
                        viewBox="0 0 16 16"
                      >
                        <path
                          d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"
                        />
                        <path
                          d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"
                        />
                      </svg>
                      Clock Out
                    </button>
                  </div>
                </div>

                <div *ngIf="activeRecord" class="alert alert-info">
                  <strong>Currently Clocked In</strong><br />
                  Clock In Time: {{ formatDateTime(activeRecord.clock_in) }}
                  <br />
                  <strong>Elapsed:</strong> {{ elapsedTime }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="row mt-4">
          <div class="col-12">
            <div class="card fade-in">
              <div class="card-body p-4">
                <h5 class="card-title fw-bold mb-4">Recent Clock Records</h5>

                <div class="table-responsive">
                  <table class="table table-hover">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Clock In</th>
                        <th>Clock Out</th>
                        <th>Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr *ngFor="let record of clockRecords">
                        <td>{{ formatDate(record.clock_in) }}</td>
                        <td>{{ formatTime(record.clock_in) }}</td>
                        <td>
                          {{
                            record.clock_out
                              ? formatTime(record.clock_out)
                              : "Active"
                          }}
                        </td>
                        <td>
                          {{
                            record.clock_out
                              ? calculateDuration(
                                  record.clock_in,
                                  record.clock_out
                                )
                              : "-"
                          }}
                        </td>
                      </tr>
                      <tr *ngIf="clockRecords.length === 0">
                        <td colspan="4" class="text-center text-muted">
                          No clock records found
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class EmployeeDashboardComponent implements OnInit {
  employee: any = null;
  clockRecords: any[] = [];
  activeRecord: any = null;
  isClockedIn: boolean = false;
  currentTime: string = "";
  successMessage: string = "";
  errorMessage: string = "";
  loading: boolean = false;
  elapsedTime: string = "";
  timerInterval: any;


  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService,
    private clockService: ClockService,
private cdr: ChangeDetectorRef,
private router: Router


  ) {}

  ngOnInit() {
    this.reloadAllData();
  
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.reloadAllData();
      });
  }

  async reloadAllData() {
    await this.loadEmployeeData();
    await this.loadClockRecords();
    await this.syncClockState();
  
    this.cdr.detectChanges();
  }
  
  
  

  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString();
  }

  async loadEmployeeData() {
    try {
      this.employee = await this.employeeService.getMyProfile();
    } catch (error: any) {
      this.errorMessage = "Failed to load employee data";
    }
  }

  async loadClockRecords() {
    try {
      this.clockRecords = await this.clockService.getMyClockRecords();
    } catch (error: any) {
      this.errorMessage = "Failed to load clock records";
    }
  }
  async checkActiveClockRecord() {
    try {
      this.activeRecord = await this.clockService.getActiveClockRecord();
      this.isClockedIn = !!this.activeRecord;
  
      if (this.isClockedIn) {
        this.startElapsedTimer();
      }
  
    } catch (error) {
      console.error("Error checking active clock record:", error);
    }
  }
  

  async clockIn() {
    this.loading = true;
    this.errorMessage = "";
    this.successMessage = "";
  
    try {
      const record = await this.clockService.clockIn();
  
      this.activeRecord = record;
      this.isClockedIn = true;
  
      // 🔥 THIS WAS MISSING
      this.startElapsedTimer();
  
      this.successMessage = "Successfully clocked in!";
      await this.loadClockRecords();
  
    } catch (error: any) {
      this.errorMessage = error?.error?.error || "Failed to clock in";
    } finally {
      this.loading = false;
    }
  }
  
  
  
  
  async clockOut() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
  
    try {
      await this.clockService.clockOut();
  
      // 🔥 Reset local UI state
      this.activeRecord = null;
      this.isClockedIn = false;
      this.stopElapsedTimer();
  
      // 🔥 Reload data from backend
      await this.loadClockRecords();
      await this.syncClockState();
  
      this.successMessage = 'Successfully clocked out!';
  
    } catch (error: any) {
      this.errorMessage = error?.error?.error || 'Failed to clock out';
    } finally {
      this.loading = false;
  
      // 🔥 Force Angular to update UI
      this.cdr.detectChanges();
    }
  }
  
  

  formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }

  formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString();
  }

  calculateDuration(clockIn: string, clockOut: string): string {
    const start = new Date(clockIn).getTime();
    const end = new Date(clockOut).getTime();
    const duration = end - start;
    const hours = Math.floor(duration / (1000 * 60 * 60));
    const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  }

  async logout() {
    try {
      if (this.isClockedIn) {
        await this.clockService.clockOut();
  
        // Update UI state
        this.activeRecord = null;
        this.isClockedIn = false;
        this.stopElapsedTimer();
      }
  
    } catch (error) {
      console.error('Auto clock-out failed on logout', error);
    } finally {
      this.authService.logout();
    }
  }
  

  startElapsedTimer() {
    if (!this.activeRecord) return;
  
    this.stopElapsedTimer();
  
    const startTime = new Date(this.activeRecord.clock_in).getTime();
  
    this.timerInterval = setInterval(() => {
      const diff = Date.now() - startTime;
  
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
      this.elapsedTime = `${hours}h ${minutes}m ${seconds}s`;
  
      // 🔥 FORCE UI UPDATE
      this.cdr.detectChanges();
    }, 1000);
  }
  
  

  stopElapsedTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    this.elapsedTime = '';
  }
  
  async syncClockState() {
    try {
      const record = await this.clockService.getActiveClockRecord();
  
      this.activeRecord = record;
      this.isClockedIn = !!record;
  
      if (this.isClockedIn) {
        this.startElapsedTimer();
      } else {
        this.stopElapsedTimer();
      }
  
    } catch (error) {
      console.error('Failed to sync clock state', error);
    }
  }
  

  ngOnDestroy() {
    this.stopElapsedTimer();
  }
  
  


  
}
