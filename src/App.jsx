import React, { useState, useEffect, useRef } from 'react';

function App() {
  // State for active tab/page
  const [activeTab, setActiveTab] = useState('home');
  
  // State for video player
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef(null);
  const progressRef = useRef(null);
  
  // State for reservation form
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [tower, setTower] = useState('');
  const [level, setLevel] = useState('');
  const [slot, setSlot] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  
  // State for subscription form
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState('');
  
  // State for status dashboard
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  
  // State for QR code modal
  const [showQRCodeModal, setShowQRCodeModal] = useState(false);
  
  // Video player functions
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  
  const updateProgress = () => {
    if (videoRef.current) {
      const currentTime = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      setCurrentTime(currentTime);
      setDuration(duration);
      
      if (progressRef.current) {
        const progressPercent = (currentTime / duration) * 100;
        progressRef.current.style.width = `${progressPercent}%`;
      }
    }
  };
  
  const setProgress = (e) => {
    const progressBar = e.currentTarget;
    const clickPosition = e.nativeEvent.offsetX;
    const width = progressBar.clientWidth;
    const percent = clickPosition / width;
    
    if (videoRef.current) {
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
  };
  
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  // Reservation functions
  const handleReservation = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!tower || !level || !slot || !date || !startTime || !endTime) {
      alert('Please fill in all fields');
      return;
    }
    
    // Create new reservation
    const newReservation = {
      id: Date.now(),
      tower,
      level,
      slot,
      date,
      startTime,
      endTime,
      status: 'Active'
    };
    
    // Add to reservations
    setReservations([...reservations, newReservation]);
    
    // Reset form and close modal
    setTower('');
    setLevel('');
    setSlot('');
    setDate('');
    setStartTime('');
    setEndTime('');
    setShowReservationModal(false);
    
    // Show confirmation
    alert('Reservation successful!');
  };
  
  // Subscription functions
  const handleSubscription = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!subscriptionPlan) {
      alert('Please select a subscription plan');
      return;
    }
    
    // Create new subscription
    const newSubscription = {
      id: Date.now(),
      plan: subscriptionPlan,
      startDate: new Date().toLocaleDateString(),
      endDate: (() => {
        const date = new Date();
        if (subscriptionPlan === 'hourly') {
          date.setHours(date.getHours() + 1);
        } else if (subscriptionPlan === 'monthly') {
          date.setMonth(date.getMonth() + 1);
        } else if (subscriptionPlan === 'annual') {
          date.setFullYear(date.getFullYear() + 1);
        }
        return date.toLocaleDateString();
      })(),
      status: 'Active'
    };
    
    // Add to subscriptions
    setSubscriptions([...subscriptions, newSubscription]);
    
    // Reset form and close modal
    setSubscriptionPlan('');
    setShowSubscriptionModal(false);
    
    // Show confirmation
    alert('Subscription successful!');
  };
  
  // Cancel reservation
  const cancelReservation = (id) => {
    const updatedReservations = reservations.filter(reservation => reservation.id !== id);
    setReservations(updatedReservations);
    alert('Reservation cancelled successfully!');
  };
  
  // Cancel subscription
  const cancelSubscription = (id) => {
    const updatedSubscriptions = subscriptions.filter(subscription => subscription.id !== id);
    setSubscriptions(updatedSubscriptions);
    alert('Subscription cancelled successfully!');
  };
  
  // Handle contact form
  const handleContactForm = (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Open email client
    window.location.href = `mailto:info@easyparking.com?subject=Contact from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    
    // Reset form
    e.target.reset();
    
    // Show confirmation
    alert('Thank you for your message! We will get back to you soon.');
  };
  
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <img src="/logo.png" alt="EASY Parking Logo" />
            EASY Parking
          </div>
          <nav className="nav">
            <a href="#" onClick={() => setActiveTab('home')}>Home</a>
            <a href="#" onClick={() => setActiveTab('about')}>About</a>
            <a href="#" onClick={() => setActiveTab('services')}>Services</a>
            <a href="#" onClick={() => setActiveTab('contact')}>Contact</a>
          </nav>
        </div>
      </header>

      <main>
        {activeTab === 'home' && (
          <>
            <section className="hero">
              <div className="container">
                <h1>Smart Parking Made Easy</h1>
                <p>Automated parking solutions for Smart Village Alexandria</p>
                <div className="hero-buttons">
                  <button className="btn-primary" onClick={() => setShowReservationModal(true)}>Reserve Now</button>
                  <button className="btn-secondary" onClick={() => setShowSubscriptionModal(true)}>Subscribe</button>
                  <button className="btn-secondary" onClick={() => setShowStatusModal(true)}>
                    My Status 
                    {(reservations.length > 0 || subscriptions.length > 0) && 
                      <span className="status-count">{reservations.length + subscriptions.length}</span>
                    }
                  </button>
                </div>
              </div>
              
              <div className="video-container">
                <video 
                  ref={videoRef}
                  className="video-player"
                  src="/WhatsAppVideo2025-09-19at23.09.50.mp4"
                  onClick={togglePlay}
                  onTimeUpdate={updateProgress}
                  onLoadedMetadata={updateProgress}
                ></video>
                
                <div className="video-controls">
                  <button className="play-pause-btn" onClick={togglePlay}>
                    {isPlaying ? '⏸️' : '▶️'}
                  </button>
                  
                  <div className="progress-bar" onClick={setProgress}>
                    <div className="progress" ref={progressRef}></div>
                  </div>
                  
                  <div className="time-display">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                  
                  <button className="mute-btn" onClick={toggleMute}>
                    {isMuted ? '🔇' : '🔊'}
                  </button>
                </div>
              </div>
            </section>

            <section className="features container">
              <div className="section-title">
                <h2>Why Choose EASY Parking?</h2>
              </div>
              
              <div className="feature-grid">
                <div className="feature-card">
                  <div className="feature-icon">🏢</div>
                  <h3>Automated Towers</h3>
                  <p>State-of-the-art mechanical towers for efficient parking with maximum security and space optimization.</p>
                </div>
                
                <div className="feature-card">
                  <div className="feature-icon">📱</div>
                  <h3>Online Reservations</h3>
                  <p>Reserve your parking spot in advance through our website or mobile app for guaranteed availability.</p>
                </div>
                
                <div className="feature-card">
                  <div className="feature-icon">💳</div>
                  <h3>Subscription Plans</h3>
                  <p>Save with our flexible subscription options including hourly, monthly, and annual plans.</p>
                </div>
                
                <div className="feature-card">
                  <div className="feature-icon">🔒</div>
                  <h3>Enhanced Security</h3>
                  <p>24/7 surveillance and secure access control to ensure your vehicle's safety at all times.</p>
                </div>
              </div>
            </section>
            
            <section className="services">
              <div className="container">
                <div className="section-title">
                  <h2>Our Services</h2>
                </div>
                
                <div className="feature-grid">
                  <div className="service-card">
                    <h3>Hourly Parking</h3>
                    <div className="service-price">25 EGP</div>
                    <div className="service-period">per hour</div>
                    <ul className="service-features">
                      <li>Flexible duration</li>
                      <li>Online reservation</li>
                      <li>Secure parking</li>
                      <li>No commitment</li>
                    </ul>
                    <button onClick={() => setShowReservationModal(true)}>Reserve Now</button>
                  </div>
                  
                  <div className="service-card">
                    <h3>Monthly Subscription</h3>
                    <div className="service-price">500 EGP</div>
                    <div className="service-period">per month</div>
                    <ul className="service-features">
                      <li>Unlimited access</li>
                      <li>Reserved spot</li>
                      <li>Priority service</li>
                      <li>Save 20% vs hourly</li>
                    </ul>
                    <button onClick={() => {
                      setSubscriptionPlan('monthly');
                      setShowSubscriptionModal(true);
                    }}>Subscribe</button>
                  </div>
                  
                  <div className="service-card">
                    <h3>Annual Subscription</h3>
                    <div className="service-price">5000 EGP</div>
                    <div className="service-period">per year</div>
                    <ul className="service-features">
                      <li>Unlimited access</li>
                      <li>Dedicated spot</li>
                      <li>VIP service</li>
                      <li>Save 1000 EGP annually</li>
                    </ul>
                    <button onClick={() => {
                      setSubscriptionPlan('annual');
                      setShowSubscriptionModal(true);
                    }}>Subscribe</button>
                  </div>
                </div>
              </div>
            </section>
            
            <section className="container">
              <div className="section-title">
                <h2>Download Our Mobile App</h2>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <p>Get the EASY Parking mobile app for convenient parking management on the go.</p>
                <button onClick={() => setShowQRCodeModal(true)}>Download Mobile App</button>
              </div>
            </section>
          </>
        )}

        {activeTab === 'about' && (
          <section className="about container">
            <div className="section-title">
              <h1>About EASY Parking</h1>
            </div>
            
            <div className="about-grid">
              <div>
                <p>EASY Parking provides innovative automated parking solutions at Smart Village on the Alexandria desert road in Egypt. Our mechanical towers offer efficient, secure parking with online reservation capabilities.</p>
                
                <p>Founded with a vision to revolutionize parking in Egypt, we combine cutting-edge technology with exceptional service to make parking hassle-free for commuters and visitors to Smart Village.</p>
                
                <h3>Our Mission</h3>
                <p>To transform the parking experience through innovative technology and exceptional service, making parking effortless, secure, and efficient for everyone.</p>
                
                <h3>Our Vision</h3>
                <p>To become the leading provider of automated parking solutions in Egypt and the Middle East, setting new standards for parking efficiency and customer satisfaction.</p>
              </div>
              
              <div className="about-image">
                <img src="/about-image.jpg" alt="EASY Parking Tower" />
              </div>
            </div>
          </section>
        )}

        {activeTab === 'services' && (
          <section className="services container">
            <div className="section-title">
              <h1>Our Services</h1>
            </div>
            
            <p>At EASY Parking, we offer a comprehensive range of parking solutions designed to meet the diverse needs of our customers. Our state-of-the-art mechanical towers provide efficient, secure parking with convenient access.</p>
            
            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon">⏱️</div>
                <h3>Hourly Parking</h3>
                <p>25 EGP per hour with online reservation</p>
                <p>Perfect for short visits and meetings at Smart Village. Reserve your spot in advance to guarantee availability.</p>
                <button onClick={() => setShowReservationModal(true)}>Reserve Now</button>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📅</div>
                <h3>Monthly Subscription</h3>
                <p>500 EGP per month with unlimited access</p>
                <p>Ideal for regular commuters and employees working at Smart Village. Enjoy unlimited access and a reserved parking spot.</p>
                <button onClick={() => {
                  setSubscriptionPlan('monthly');
                  setShowSubscriptionModal(true);
                }}>Subscribe</button>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📆</div>
                <h3>Annual Subscription</h3>
                <p>5000 EGP per year (save 1000 EGP)</p>
                <p>Our best value option for daily commuters. Get a dedicated parking spot with VIP service and significant savings.</p>
                <button onClick={() => {
                  setSubscriptionPlan('annual');
                  setShowSubscriptionModal(true);
                }}>Subscribe</button>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🏢</div>
                <h3>Corporate Packages</h3>
                <p>Custom solutions for businesses</p>
                <p>Tailored parking solutions for companies located at Smart Village. Contact us for custom quotes and special rates.</p>
                <button onClick={() => setActiveTab('contact')}>Contact Us</button>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'contact' && (
          <section className="contact container">
            <div className="section-title">
              <h1>Contact Us</h1>
            </div>
            
            <div className="contact-grid">
              <div className="contact-info">
                <p>Get in touch with our team for inquiries, support, or partnership opportunities.</p>
                
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h3>Email</h3>
                    <p><a href="mailto:info@easyparking.com">info@easyparking.com</a></p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div>
                    <h3>Phone</h3>
                    <p><a href="tel:+201111114114">+201111114114</a></p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h3>Location</h3>
                    <p>Smart Village, Alexandria Desert Road, Egypt</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div>
                    <h3>Working Hours</h3>
                    <p>24/7 - Our parking towers are always accessible</p>
                    <p>Customer Service: 8:00 AM - 8:00 PM</p>
                  </div>
                </div>
                
                <div className="social-links">
                  <a href="https://facebook.com/easyparking.smartvillage" target="_blank" className="social-icon">f</a>
                  <a href="https://instagram.com/easyparking.smartvillage" target="_blank" className="social-icon">ig</a>
                  <a href="https://youtube.com/@easyparking.smartvillage" target="_blank" className="social-icon">yt</a>
                </div>
              </div>
              
              <div className="contact-form">
                <h3>Send Us a Message</h3>
                <form onSubmit={handleContactForm}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input type="tel" id="phone" name="phone" required />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                  </div>
                  
                  <button type="submit" className="form-button">Send Message</button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <div className="footer-logo">
              <img src="/logo.png" alt="EASY Parking Logo" />
              EASY Parking
            </div>
            <p>Smart automated parking solutions for Smart Village Alexandria</p>
            <div className="social-links">
              <a href="https://facebook.com/easyparking.smartvillage" target="_blank" className="social-icon">f</a>
              <a href="https://instagram.com/easyparking.smartvillage" target="_blank" className="social-icon">ig</a>
              <a href="https://youtube.com/@easyparking.smartvillage" target="_blank" className="social-icon">yt</a>
            </div>
          </div>
          
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#" onClick={() => setActiveTab('home')}>Home</a></li>
              <li><a href="#" onClick={() => setActiveTab('about')}>About</a></li>
              <li><a href="#" onClick={() => setActiveTab('services')}>Services</a></li>
              <li><a href="#" onClick={() => setActiveTab('contact')}>Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li><a href="#" onClick={() => setShowReservationModal(true)}>Hourly Parking</a></li>
              <li><a href="#" onClick={() => {
                setSubscriptionPlan('monthly');
                setShowSubscriptionModal(true);
              }}>Monthly Subscription</a></li>
              <li><a href="#" onClick={() => {
                setSubscriptionPlan('annual');
                setShowSubscriptionModal(true);
              }}>Annual Subscription</a></li>
              <li><a href="#" onClick={() => setActiveTab('contact')}>Corporate Packages</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#" onClick={() => setActiveTab('contact')}>Contact Us</a></li>
              <li><a href="#" onClick={() => setShowStatusModal(true)}>My Reservations</a></li>
              <li><a href="#" onClick={() => setShowQRCodeModal(true)}>Download App</a></li>
              <li><a href="tel:+201111114114">Call Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          &copy; {new Date().getFullYear()} EASY Parking. All rights reserved.
        </div>
      </footer>
      
      {/* Reservation Modal */}
      {showReservationModal && (
        <div className="modal-overlay" onClick={() => setShowReservationModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Reserve Parking</h2>
              <button className="modal-close" onClick={() => setShowReservationModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              <form className="reservation-form" onSubmit={handleReservation}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="tower">Tower</label>
                    <select id="tower" value={tower} onChange={e => setTower(e.target.value)} required>
                      <option value="">Select Tower</option>
                      <option value="A">Tower A</option>
                      <option value="B">Tower B</option>
                      <option value="C">Tower C</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="level">Level</label>
                    <select id="level" value={level} onChange={e => setLevel(e.target.value)} required>
                      <option value="">Select Level</option>
                      <option value="1">Level 1</option>
                      <option value="2">Level 2</option>
                      <option value="3">Level 3</option>
                      <option value="4">Level 4</option>
                      <option value="5">Level 5</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="slot">Slot</label>
                  <select id="slot" value={slot} onChange={e => setSlot(e.target.value)} required>
                    <option value="">Select Slot</option>
                    <option value="Any">Any Available</option>
                    {Array.from({ length: 20 }, (_, i) => i + 1).map(num => (
                      <option key={num} value={num}>Slot {num}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="date">Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    value={date} 
                    onChange={e => setDate(e.target.value)} 
                    min={new Date().toISOString().split('T')[0]} 
                    required 
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="startTime">Start Time</label>
                    <input type="time" id="startTime" value={startTime} onChange={e => setStartTime(e.target.value)} required />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="endTime">End Time</label>
                    <input type="time" id="endTime" value={endTime} onChange={e => setEndTime(e.target.value)} required />
                  </div>
                </div>
                
                <div className="modal-footer">
                  <button type="button" onClick={() => setShowReservationModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">Reserve</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      
      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="modal-overlay" onClick={() => setShowSubscriptionModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Choose Subscription</h2>
              <button className="modal-close" onClick={() => setShowSubscriptionModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              <form onSubmit={handleSubscription}>
                <div className="form-group">
                  <label className="form-label">Select Plan</label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label>
                      <input 
                        type="radio" 
                        name="plan" 
                        value="hourly" 
                        checked={subscriptionPlan === 'hourly'} 
                        onChange={() => setSubscriptionPlan('hourly')} 
                      />
                      Hourly - 25 EGP per hour
                    </label>
                    
                    <label>
                      <input 
                        type="radio" 
                        name="plan" 
                        value="monthly" 
                        checked={subscriptionPlan === 'monthly'} 
                        onChange={() => setSubscriptionPlan('monthly')} 
                      />
                      Monthly - 500 EGP per month
                    </label>
                    
                    <label>
                      <input 
                        type="radio" 
                        name="plan" 
                        value="annual" 
                        checked={subscriptionPlan === 'annual'} 
                        onChange={() => setSubscriptionPlan('annual')} 
                      />
                      Annual - 5000 EGP per year (save 1000 EGP)
                    </label>
                  </div>
                </div>
                
                <div className="modal-footer">
                  <button type="button" onClick={() => setShowSubscriptionModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">Subscribe</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      
      {/* Status Modal */}
      {showStatusModal && (
        <div className="modal-overlay" onClick={() => setShowStatusModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">My Status</h2>
              <button className="modal-close" onClick={() => setShowStatusModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body status-dashboard">
              <div className="status-section">
                <div className="status-header">
                  <h3>Current Reservations</h3>
                  {reservations.length > 0 && (
                    <span className="status-count">{reservations.length}</span>
                  )}
                </div>
                
                {reservations.length > 0 ? (
                  reservations.map(reservation => (
                    <div key={reservation.id} className="status-item">
                      <div className="status-details">
                        <div className="status-title">
                          Tower {reservation.tower}, Level {reservation.level}, Slot {reservation.slot}
                        </div>
                        <div className="status-info">
                          {reservation.date} • {reservation.startTime} - {reservation.endTime}
                        </div>
                      </div>
                      <div className="status-action">
                        <button className="cancel-btn" onClick={() => cancelReservation(reservation.id)}>Cancel</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No active reservations</p>
                )}
              </div>
              
              <div className="status-section">
                <div className="status-header">
                  <h3>Active Subscriptions</h3>
                  {subscriptions.length > 0 && (
                    <span className="status-count">{subscriptions.length}</span>
                  )}
                </div>
                
                {subscriptions.length > 0 ? (
                  subscriptions.map(subscription => (
                    <div key={subscription.id} className="status-item">
                      <div className="status-details">
                        <div className="status-title">
                          {subscription.plan === 'hourly' ? 'Hourly' : 
                           subscription.plan === 'monthly' ? 'Monthly' : 'Annual'} Plan
                        </div>
                        <div className="status-info">
                          Valid from {subscription.startDate} to {subscription.endDate}
                        </div>
                      </div>
                      <div className="status-action">
                        <button className="cancel-btn" onClick={() => cancelSubscription(subscription.id)}>Cancel</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No active subscriptions</p>
                )}
              </div>
            </div>
            
            <div className="modal-footer">
              <button onClick={() => setShowStatusModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
      
      {/* QR Code Modal */}
      {showQRCodeModal && (
        <div className="modal-overlay" onClick={() => setShowQRCodeModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Download Mobile App</h2>
              <button className="modal-close" onClick={() => setShowQRCodeModal(false)}>&times;</button>
            </div>
            
            <div className="modal-body">
              <div className="qr-code-container">
                <p>Scan this QR code to download the EASY Parking mobile app:</p>
                
                <div className="qr-code">
                  <div className="qr-code-pattern"></div>
                </div>
                
                <p className="qr-code-text">
                  Or visit this link on your mobile device:
                </p>
                <a href="https://app.easyparking.smartvillage.com/download" className="qr-code-link" target="_blank">
                  app.easyparking.smartvillage.com/download
                </a>
              </div>
            </div>
            
            <div className="modal-footer">
              <button onClick={() => setShowQRCodeModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
