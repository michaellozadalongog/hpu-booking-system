import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle, Zap, Users, Eye, Send, Check, Download, Trash2, Search, Filter } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// ==================== BOOKING PAGE ====================
function BookingPage() {
  const [selectedMonth, setSelectedMonth] = useState('May');
  const [selectedContentType, setSelectedContentType] = useState('testimonial');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookingStep, setBookingStep] = useState('type');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    major: '',
    department: '',
    whyInterested: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [bookedTimes, setBookedTimes] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const months = [
    { name: 'May', dates: [5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30] },
    { name: 'June', dates: [2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24, 25, 26, 27, 30] },
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
  ];

  const currentMonth = months.find(m => m.name === selectedMonth);
  const bookedTimesList = bookedTimes[selectedDate] || [];

  // Fetch booked times when date changes
  useEffect(() => {
    if (selectedDate) {
      fetchBookedTimes(selectedDate);
    }
  }, [selectedDate]);

  const fetchBookedTimes = async (date) => {
    try {
      const response = await fetch(`${API_URL}/booked-times/${date}`);
      const data = await response.json();
      setBookedTimes(prev => ({
        ...prev,
        [date]: data.bookedTimes || []
      }));
    } catch (err) {
      console.error('Error fetching booked times:', err);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          type: selectedContentType,
          major: selectedContentType === 'testimonial' ? formData.major : '',
          department: selectedContentType === 'spotlight' ? formData.department : '',
          whyInterested: formData.whyInterested,
          date: `${selectedMonth} ${selectedDate}`,
          time: selectedTime,
          status: 'pending'
        })
      });

      if (!response.ok) throw new Error('Failed to create booking');
      
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetBooking = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingStep('type');
    setFormData({ name: '', email: '', phone: '', major: '', department: '', whyInterested: '' });
    setSubmitted(false);
    setError(null);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed! 🎉</h1>
            
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-8 text-left">
              <h2 className="font-bold text-green-900 mb-4">Your Interview Details:</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Content Type:</span>
                  <span className="font-bold">{selectedContentType === 'testimonial' ? '📝 Student Testimonial' : '👨‍🏫 Faculty Spotlight'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Date:</span>
                  <span className="font-bold">{selectedMonth} {selectedDate}, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Time:</span>
                  <span className="font-bold">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Your Name:</span>
                  <span className="font-bold">{formData.name}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-left mb-8">
              <h3 className="font-bold text-blue-900 mb-3">What Happens Next:</h3>
              <ol className="space-y-2 text-sm text-gray-700">
                <li><span className="font-bold text-blue-600">1.</span> We'll send you a confirmation email</li>
                <li><span className="font-bold text-blue-600">2.</span> 48 hours before, we'll send interview questions</li>
                <li><span className="font-bold text-blue-600">3.</span> Show up 5 minutes early</li>
                <li><span className="font-bold text-blue-600">4.</span> Quick 15-20 minute interview</li>
                <li><span className="font-bold text-blue-600">5.</span> We'll send you the video when published!</li>
              </ol>
            </div>

            <button
              onClick={resetBooking}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
            >
              Book Another Interview
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📹 HPU Interview Booking</h1>
          <p className="text-lg text-gray-600">Share Your HPU Story on Social Media</p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Content Type Selection */}
        {bookingStep === 'type' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Would You Like to Do?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => { setSelectedContentType('testimonial'); setBookingStep('date'); }}
                className="border-2 border-gray-300 rounded-xl p-8 hover:border-blue-600 hover:bg-blue-50 transition"
              >
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Student Testimonial</h3>
                <p className="text-gray-600 text-sm">Share your HPU experience and why you chose us</p>
              </button>

              <button
                onClick={() => { setSelectedContentType('spotlight'); setBookingStep('date'); }}
                className="border-2 border-gray-300 rounded-xl p-8 hover:border-blue-600 hover:bg-blue-50 transition"
              >
                <div className="text-4xl mb-4">👨‍🏫</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Faculty/Staff Spotlight</h3>
                <p className="text-gray-600 text-sm">Talk about your teaching and impact on students</p>
              </button>
            </div>
          </div>
        )}

        {/* Date Selection */}
        {bookingStep === 'date' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pick a Date</h2>
            <div className="mb-8">
              <div className="flex gap-3 mb-6">
                {months.map(month => (
                  <button
                    key={month.name}
                    onClick={() => setSelectedMonth(month.name)}
                    className={`px-6 py-3 rounded-lg font-semibold transition ${
                      selectedMonth === month.name ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {month.name}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-3">
                {currentMonth.dates.map(date => (
                  <button
                    key={date}
                    onClick={() => { setSelectedDate(date); setBookingStep('time'); }}
                    className="py-4 rounded-lg font-bold bg-blue-100 text-blue-900 hover:bg-blue-600 hover:text-white transition"
                  >
                    <div>{selectedMonth}</div>
                    <div className="text-lg">{date}</div>
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setBookingStep('type')}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              ← Back
            </button>
          </div>
        )}

        {/* Time Selection */}
        {bookingStep === 'time' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pick a Time</h2>
            <div className="mb-8 p-4 bg-gray-100 rounded-lg">
              <p className="text-lg font-bold">{selectedMonth} {selectedDate}, 2026</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {timeSlots.map(time => {
                const isBooked = bookedTimesList.includes(time);
                return (
                  <button
                    key={time}
                    onClick={() => { setSelectedTime(time); setBookingStep('form'); }}
                    disabled={isBooked}
                    className={`py-4 rounded-lg font-semibold transition ${
                      isBooked ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-green-100 text-green-900 hover:bg-green-600 hover:text-white'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setBookingStep('date')}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              ← Back
            </button>
          </div>
        )}

        {/* Info Form */}
        {bookingStep === 'form' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell Us About Yourself</h2>
            <div className="space-y-4 mb-8">
              <input
                type="text"
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email *"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone *"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
              {selectedContentType === 'testimonial' ? (
                <input
                  type="text"
                  placeholder="Major/Year"
                  value={formData.major}
                  onChange={(e) => setFormData({...formData, major: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                />
              )}
              <textarea
                placeholder="Why are you interested? (Optional)"
                value={formData.whyInterested}
                onChange={(e) => setFormData({...formData, whyInterested: e.target.value})}
                rows="4"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setBookingStep('time')}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-100"
              >
                Back
              </button>
              <button
                onClick={() => setBookingStep('confirm')}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg"
              >
                Review & Confirm
              </button>
            </div>
          </div>
        )}

        {/* Confirmation */}
        {bookingStep === 'confirm' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Confirm Your Interview</h2>
            <div className="space-y-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Interview Details:</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-bold">{selectedContentType === 'testimonial' ? '📝 Student Testimonial' : '👨‍🏫 Faculty Spotlight'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-bold">{selectedMonth} {selectedDate}, 2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-bold">{selectedTime}</span>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-4">Your Information:</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-bold">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-bold">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-bold">{formData.phone}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setBookingStep('form')}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-100"
              >
                Edit Info
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Confirming...' : '✓ Confirm Booking'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== ADMIN DASHBOARD ====================
function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_URL}/bookings`);
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateBooking = async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const updated = await response.json();
      setBookings(bookings.map(b => b._id === id ? updated : b));
      if (selectedBooking?._id === id) {
        setSelectedBooking(updated);
      }
    } catch (error) {
      console.error('Error updating booking:', error);
    }
  };

  const deleteBooking = async (id) => {
    if (window.confirm('Delete this booking?')) {
      try {
        await fetch(`${API_URL}/bookings/${id}`, { method: 'DELETE' });
        setBookings(bookings.filter(b => b._id !== id));
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || b.type === filterType;
    const matchesStatus = filterStatus === 'all' || b.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    filmed: bookings.filter(b => b.filmed).length,
    published: bookings.filter(b => b.published).length
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">📊 HPU Interview Admin</h1>
          <p className="text-blue-100">Manage all bookings</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-semibold">Total Bookings</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <p className="text-gray-600 text-sm font-semibold">Confirmed</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">{stats.confirmed}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-500">
            <p className="text-gray-600 text-sm font-semibold">Filmed</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">{stats.filmed}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <p className="text-gray-600 text-sm font-semibold">Published</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">{stats.published}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <input
                type="text"
                placeholder="Search name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Types</option>
              <option value="testimonial">Testimonial</option>
              <option value="spotlight">Spotlight</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading bookings...</div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No bookings yet</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Name</th>
                    <th className="px-6 py-3 text-left font-semibold">Type</th>
                    <th className="px-6 py-3 text-left font-semibold">Date & Time</th>
                    <th className="px-6 py-3 text-left font-semibold">Status</th>
                    <th className="px-6 py-3 text-left font-semibold">Progress</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(booking => (
                    <tr key={booking._id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-semibold">{booking.name}</p>
                        <p className="text-xs text-gray-500">{booking.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-bold ${booking.type === 'testimonial' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                          {booking.type === 'testimonial' ? '📝' : '👨‍🏫'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <p className="font-semibold">{booking.date}</p>
                        <p>{booking.time}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-bold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {booking.status === 'confirmed' ? '✓' : '⏳'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          <span className={`px-2 py-1 rounded text-xs ${booking.filmed ? 'bg-orange-100 text-orange-800' : 'bg-gray-100 text-gray-600'}`}>
                            {booking.filmed ? '✓ Filmed' : 'Not Filmed'}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs ${booking.published ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-600'}`}>
                            {booking.published ? '✓ Pub' : 'Not Pub'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedBooking(booking)}
                            className="p-2 hover:bg-blue-100 rounded text-blue-600"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateBooking(booking._id, {filmed: !booking.filmed})}
                            className={`p-2 rounded ${booking.filmed ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'}`}
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateBooking(booking._id, {published: !booking.published})}
                            className={`p-2 rounded ${booking.published ? 'bg-purple-100 text-purple-600' : 'hover:bg-gray-100'}`}
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteBooking(booking._id)}
                            className="p-2 hover:bg-red-100 rounded text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">{selectedBooking.name}</h2>
                <button onClick={() => setSelectedBooking(null)} className="text-2xl">✕</button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-xs uppercase text-gray-600 mb-1">Email</p>
                  <p className="font-semibold">{selectedBooking.email}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-600 mb-1">Phone</p>
                  <p className="font-semibold">{selectedBooking.phone}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-600 mb-1">Date & Time</p>
                  <p className="font-semibold">{selectedBooking.date} at {selectedBooking.time}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-gray-600 mb-1">Status</p>
                  <span className={`px-3 py-1 rounded text-xs font-bold inline-block ${selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {selectedBooking.status}
                  </span>
                </div>
              </div>

              <div className="border-t pt-6 mb-6">
                <h3 className="font-bold mb-4">Production Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span>Filmed</span>
                    <button
                      onClick={() => updateBooking(selectedBooking._id, {filmed: !selectedBooking.filmed})}
                      className={`px-4 py-2 rounded font-semibold ${selectedBooking.filmed ? 'bg-orange-100 text-orange-800' : 'bg-gray-200'}`}
                    >
                      {selectedBooking.filmed ? '✓ Filmed' : 'Not Filmed'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span>Published</span>
                    <button
                      onClick={() => updateBooking(selectedBooking._id, {published: !selectedBooking.published})}
                      className={`px-4 py-2 rounded font-semibold ${selectedBooking.published ? 'bg-purple-100 text-purple-800' : 'bg-gray-200'}`}
                    >
                      {selectedBooking.published ? '✓ Published' : 'Not Published'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span>Confirmed</span>
                    <button
                      onClick={() => updateBooking(selectedBooking._id, {status: selectedBooking.status === 'confirmed' ? 'pending' : 'confirmed'})}
                      className={`px-4 py-2 rounded font-semibold ${selectedBooking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-gray-200'}`}
                    >
                      {selectedBooking.status === 'confirmed' ? '✓ Confirmed' : 'Pending'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 font-bold rounded-lg hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [view, setView] = useState('booking'); // 'booking' or 'admin'

  return (
    <div>
      {/* Navigation */}
      <div className="fixed top-0 right-0 p-4 z-40 flex gap-2">
        <button
          onClick={() => setView('booking')}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            view === 'booking' ? 'bg-blue-600 text-white' : 'bg-white text-gray-900 border border-gray-300'
          }`}
        >
          📹 Booking
        </button>
        <button
          onClick={() => setView('admin')}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            view === 'admin' ? 'bg-blue-600 text-white' : 'bg-white text-gray-900 border border-gray-300'
          }`}
        >
          📊 Admin
        </button>
      </div>

      {view === 'booking' ? <BookingPage /> : <AdminDashboard />}
    </div>
  );
}