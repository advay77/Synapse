"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, CheckCircle } from "lucide-react";
import Calendar from "react-calendar";
import Swal from "sweetalert2";

export default function CaregiverSchedulePage() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState("");

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  const handleBookSession = () => {
    if (!selectedTime) {
      Swal.fire({
        icon: 'warning',
        title: 'Please select a time',
        text: 'You need to select a time slot for the session.',
        confirmButtonColor: '#6366f1'
      });
      return;
    }

    // Here you would typically make an API call to book the session
    // For now, we'll just show a success message

    Swal.fire({
      icon: 'success',
      title: 'Session Booked!',
      text: `Your caregiver session has been booked for ${selectedDate.toDateString()} at ${selectedTime}`,
      confirmButtonColor: '#6366f1',
      timer: 3000,
      timerProgressBar: true
    });

    // Reset the modal
    setShowCalendar(false);
    setSelectedTime("");
  };

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-8 tracking-tight">
          Caregiver Schedule
        </h1>

        <div className="glass-card rounded-[30px] md:rounded-[40px] p-8 md:p-12">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-indigo-500/10 rounded-3xl flex items-center justify-center border border-indigo-500/20">
              <CalendarIcon className="w-10 h-10 text-indigo-400" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-heading font-black text-white">
                Schedule Your Session
              </h2>
              <p className="text-zinc-400 text-lg">
                Book a session with your caregiver at your preferred date and time.
              </p>
            </div>

            <button
              onClick={() => setShowCalendar(true)}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-lg uppercase tracking-wide rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all hover:scale-105"
            >
              View Session
            </button>
          </div>
        </div>

        {/* Calendar Modal */}
        {showCalendar && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#1a1a1a] border border-white/10 rounded-[30px] p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-heading font-black text-white">
                  Select Date & Time
                </h3>
                <button
                  onClick={() => setShowCalendar(false)}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Calendar */}
              <div className="mb-6">
                <Calendar
                  onChange={(value) => {
                    if (value instanceof Date) {
                      setSelectedDate(value);
                    }
                  }}
                  value={selectedDate}
                  className="react-calendar-custom"
                  minDate={new Date()}
                />
              </div>

              {/* Time Slots */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Select Time
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-xl font-medium transition-all ${
                        selectedTime === time
                          ? "bg-indigo-600 text-white"
                          : "bg-white/5 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBookSession}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-lg uppercase tracking-wide rounded-2xl shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Book Session
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}