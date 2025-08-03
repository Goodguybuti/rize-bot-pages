document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const guildId = urlParams.get('guild_id');
    
    if (!guildId) {
        document.getElementById('subscribe-message').innerHTML = `
            <h2 class="error">⚠️ Invalid Link</h2>
            <p class="error">This subscription link appears to be invalid or expired.</p>
            <p>Please try the subscription process again from Discord using the <code>/rizeplus subscribe</code> command.</p>
        `;
        return;
    }
    
    // Handle subscribe button click
    document.getElementById('subscribe-btn').addEventListener('click', async function() {
        this.disabled = true;
        this.textContent = 'Processing...';
        
        try {
            // Create a simple Stripe payment link with metadata
            const stripePaymentUrl = `https://buy.stripe.com/your-payment-link?client_reference_id=${guildId}`;
            
            // For now, we'll redirect to a placeholder
            // In production, you would create the actual Stripe payment link
            alert('This would redirect to Stripe payment page. Please set up your Stripe payment link in the code.');
            
            // Example of what the redirect would look like:
            // window.location.href = stripePaymentUrl;
            
        } catch (error) {
            console.error('Subscription error:', error);
            this.disabled = false;
            this.textContent = 'Subscribe Now';
            alert('An error occurred. Please try again.');
        }
    });
});
