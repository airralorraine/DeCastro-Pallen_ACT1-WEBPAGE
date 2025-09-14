// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all elements
    const titles = document.querySelectorAll('.title-year');
    const milestones = document.querySelectorAll('.milestone');
    const container = document.getElementById('milestones-container');
    
    // Track if we're in focus mode
    let isFocusMode = false;
    let focusedMilestone = null;
    
    // Function to exit focus mode
    function exitFocusMode() {
        // Remove focus from all milestones
        milestones.forEach(m => {
            m.classList.remove('focused', 'blurred');
            m.querySelector('.details').classList.remove('expanded');
            m.querySelector('.title-year').classList.remove('expanded');
        });
        
        // Reset focus state
        isFocusMode = false;
        focusedMilestone = null;
    }
    
    // Add click event to each title
    titles.forEach(title => {
        title.addEventListener('click', function() {
            // Find the parent milestone and details element
            const milestone = this.closest('.milestone');
            const details = this.nextElementSibling;
            
            // Check if this milestone is already focused
            const isFocused = milestone.classList.contains('focused');
            
            // If we're in focus mode and clicking the focused milestone, exit focus mode
            if (isFocusMode && isFocused) {
                exitFocusMode();
                return;
            }
            
            // If not already focused, focus on this milestone
            if (!isFocused) {
                // Remove focus from all milestones
                milestones.forEach(m => {
                    m.classList.remove('focused', 'blurred');
                    m.querySelector('.details').classList.remove('expanded');
                    m.querySelector('.title-year').classList.remove('expanded');
                });
                
                // Focus on this milestone
                milestone.classList.add('focused');
                this.classList.add('expanded');
                details.classList.add('expanded');
                
                // Blur all other milestones
                milestones.forEach(m => {
                    if (m !== milestone) {
                        m.classList.add('blurred');
                    }
                });
                
                // Set focus state
                isFocusMode = true;
                focusedMilestone = milestone;
                
                // Scroll to the focused milestone
                milestone.scrollIntoView({behavior: 'smooth', block: 'center'});
            }
        });
    });
    
    // Add click event to container to exit focus mode when clicking outside
    container.addEventListener('click', function(e) {
        // Check if click is on a milestone or its children
        if (!e.target.closest('.milestone') && isFocusMode) {
            exitFocusMode();
        }
    });
    
    // Add keyboard event to exit focus mode with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isFocusMode) {
            exitFocusMode();
        }
    });
    
    // Ensure video plays correctly on mobile devices
    const video = document.getElementById('bg-video');
    if (video) {
        video.play().catch(error => {
            console.log('Video autoplay prevented:', error);
            // Add a fallback or play button if needed
        });
    }
});