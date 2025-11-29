import { useEffect } from 'react';
import axios from 'axios';

const AutoSubmitVisitorData = ({ user_id, shop_id }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL;

    useEffect(() => {
        // Function to collect visitor data
        const collectVisitorData = async () => {
            // Get browser data
            const userAgent = navigator.userAgent;
            const deviceType = /Mobi|Tablet|iPad|Android/.test(userAgent) ? 'Mobile' : 'Desktop';
            const screenWidth = window.screen.width;
            const screenHeight = window.screen.height;

            // Get geolocation and ISP data from ipinfo.io
            const ipInfo = await getIPInfo();

            // Get referrer and current URL
            const referrer = document.referrer && document.referrer !== '' ? document.referrer : 'Direct Visit';
            const currentUrl = window.location.href;

            // Prepare data to send
            const visitorData = {
                user_id: user_id,
                shop_id: shop_id,
                ip_address: ipInfo.ip,
                browser: userAgent,
                device_type: deviceType,
                screen_width: screenWidth,
                screen_height: screenHeight,
                country: ipInfo.country,
                city: ipInfo.city,
                referrer: referrer,
                current_url: currentUrl,
                region: ipInfo.region,
                loc: ipInfo.loc,
                postal: ipInfo.postal,
                timezone: ipInfo.timezone,
                isp_name: ipInfo.company?.name || 'Unknown',
                isp_domain: ipInfo.company?.domain || 'Unknown',
                isp_type: ipInfo.company?.type || 'Unknown',
                abuse_address: ipInfo.abuse?.address || 'Unknown',
                vpn: ipInfo.privacy?.vpn || false,
            };

            // Send data to API (API will handle duplicate submission logic)
            try {
                const response = await axios.post(`${baseUri}/api/visitor-data`, visitorData);
                // console.log('Visitor data submitted successfully:', response.data);

                // Store last visit time for this specific shop
                let visitHistory = JSON.parse(localStorage.getItem('visitHistory')) || {};
                visitHistory[`shop_${shop_id}`] = new Date().getTime();
                localStorage.setItem('visitHistory', JSON.stringify(visitHistory));

            } catch (error) {
                console.error('Error submitting visitor data:', error);
            }
        };

        // Function to get visitor's data from ipinfo.io
        const getIPInfo = async () => {
            try {
                const response = await fetch('https://ipinfo.io/json?token=1f3bb4287c7261');
                return await response.json();
            } catch (error) {
                console.error('Error fetching IP info:', error);
                return {
                    ip: 'Unknown',
                    city: 'Unknown',
                    region: 'Unknown',
                    country: 'Unknown',
                    loc: 'Unknown',
                    postal: 'Unknown',
                    timezone: 'Unknown',
                    company: {},
                    abuse: {},
                    privacy: {},
                };
            }
        };

        // Check if visitor data has been submitted for this shop in the last 24 hours
        const checkLastVisit = () => {
            let visitHistory = JSON.parse(localStorage.getItem('visitHistory')) || {};
            const lastVisitTime = visitHistory[`shop_${shop_id}`];
            const currentTime = new Date().getTime();

            if (lastVisitTime && currentTime - lastVisitTime < 24 * 60 * 60 * 1000) {
                // console.log(`Visitor data already submitted for Shop ${shop_id} within the last 24 hours`);
                return; // Skip data submission for this shop
            }

            // If no visit or more than 24 hours, collect and submit data
            collectVisitorData();
        };

        checkLastVisit();
    }, [user_id, shop_id]);

    return null;
};

export default AutoSubmitVisitorData;
