document.getElementById('testimonials-placeholder').outerHTML = `
<section id="testimonials" class="section bg-light">
    <div class="container">
        <div class="section-header text-center">
            <h2>What Our Users Say</h2>
            <p>Don't just take our word for it.</p>
        </div>
        
        <div class="testimonial-slider-container">
            <div class="testimonial-track" id="testimonial-track">
                <div class="testimonial-card">
                    <div class="stars">
                        <i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i>
                    </div>
                    <p class="review">"Booking my event tickets was incredibly easy. The whole process took less than two minutes. Highly recommended!"</p>
                    <div class="user-info">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Sarah J." class="avatar">
                        <div>
                            <h4>Sarah Jenkins</h4>
                            <span>Design Student, Dhaka</span>
                        </div>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="stars">
                        <i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i>
                    </div>
                    <p class="review">"Finally a simple way to discover events and keep all my tickets in one place. The digital ticket feature is a lifesaver."</p>
                    <div class="user-info">
                        <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150" alt="Michael T." class="avatar">
                        <div>
                            <h4>Michael Torres</h4>
                            <span>Tech Entrepreneur</span>
                        </div>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="stars">
                        <i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-half-fill"></i>
                    </div>
                    <p class="review">"The interface is clean, fast and very easy to use. I found some amazing local concerts I wouldn't have known about otherwise."</p>
                    <div class="user-info">
                        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" alt="Emily R." class="avatar">
                        <div>
                            <h4>Emily Rahman</h4>
                            <span>Music Enthusiast</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Controls for mobile -->
            <div class="slider-controls">
                <button class="slider-btn prev-btn" aria-label="Previous"><i class="ri-arrow-left-s-line"></i></button>
                <div class="slider-dots" id="slider-dots"></div>
                <button class="slider-btn next-btn" aria-label="Next"><i class="ri-arrow-right-s-line"></i></button>
            </div>
        </div>
    </div>
</section>

`;
