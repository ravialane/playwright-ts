import {test, expect, type Locator} from '@playwright/test';

test('Assignment-1', async({page}) => {

    const baseURL = "https://eventhub.rahulshettyacademy.com";
    const userName = "rkshetty1@gmail.com";
    const passwrod = "Pswd@321";

    // login(userName, passwrod, page);
    await page.goto(baseURL);
    const userInputField = page.getByPlaceholder("you@email.com");
    const passwordField = page.getByLabel("password");
    const loginButton = page.locator("#login-btn");
    const browseEventsButton = page.getByRole("link", {name: "Browse Events →"});

    // Step: 1
    await userInputField.fill(userName);
    await passwordField.fill(passwrod);
    await loginButton.click();
    await expect(browseEventsButton).toBeVisible();

    // Step: 2
    await page.goto("https://eventhub.rahulshettyacademy.com/admin/events");
    const eventTitle = `Test Event ${Date.now()}`;
    const titleField = page.getByTestId("event-title-input");
    const descriptionField = page.getByPlaceholder("Describe the event…");
    const cityField = page.getByLabel("city");
    const venueField = page.getByLabel("venue");
    const eventDateTime = page.getByRole('textbox', { name: 'Event Date & Time*' });
    const priceField = page.getByRole("spinbutton", { name: 'Price ($)*' });
    const totalSeatsField = page.getByRole("spinbutton", { name: 'Total Seats*'});
    const addEventButton = page.getByTestId("add-event-btn");

    await expect(titleField).toBeVisible();
    await titleField.fill(eventTitle);
    await descriptionField.fill("hello, this is description of the event");
    await cityField.fill("Bangalore");
    await venueField.fill("ABC");
    await eventDateTime.fill("2027-04-23T12:22");
    await priceField.fill("100");
    await totalSeatsField.fill("5");
    await addEventButton.click();

    const eventCreatedBanner = page.getByText('Event created!');
    await expect(eventCreatedBanner).toBeVisible();

    // Step: 3
    await page.goto("https://eventhub.rahulshettyacademy.com/events")
    const events = page.getByTestId("event-card");
    const eventsCount = await events.count();
    await events.first().isVisible();

    let seatsAvailableText: string | null = null;
    // expect(events.locator("h3").hasText(eventTitle)).toBeVisible({timeout: 5000});
    for (let i = 0; i < eventsCount; ++i) {
        const isEventMatch = await events
            .nth(i)
            .getByRole("link", { name: eventTitle })
            .isVisible();

        if (isEventMatch) {
            seatsAvailableText = await events.nth(i).getByText("seat").textContent();
            break;
        }
    }

    console.log(seatsAvailableText);

    if (!seatsAvailableText) {
        throw new Error(`Could not find seat count for event "${eventTitle}"`);
    }

    const seatsAvailable = parseInt(seatsAvailableText, 10);

    // Step: 4
    await events.filter({hasText: eventTitle}).getByTestId("book-now-btn").click();

    // Step: 5
    const fillNameField = page.getByRole("textbox", {name: "Full Name"});
    const emailField = page.getByRole("textbox", {name: "Email"});
    const phoneField = page.getByRole("textbox", {name: "Phone Number"});
    const confirmBooking = page.getByRole("button", {name: 'Confirm Booking'});
    await expect(fillNameField).toBeVisible();
    await fillNameField.fill("rkshetty1");
    await emailField.fill("rkshetty1@gmail.com");
    await phoneField.fill("6356535652");
    await confirmBooking.click();

    // Step: 6
    const bookingConfirmed = page.getByText("Booking Confirmed!");
    const ticketsReserved = page.getByText("Your tickets are reserved.");
    const bookingRefLocator = page.locator(".booking-ref");

    await expect(bookingConfirmed).toBeVisible();
    expect(ticketsReserved.isVisible).toBeTruthy();
    const bookingRef = await bookingRefLocator.first().textContent();

    // Step: 7
    const viewMyBookingsButton = page.getByRole("button", {name: 'View My Bookings'});
    await viewMyBookingsButton.click();

    await expect(page).toHaveURL(baseURL + '/bookings');
    const myBookingCards = page.locator("#booking-card");
    const bookingCount = await myBookingCards.count();
    await expect(myBookingCards.first()).toBeVisible();

    for(let i=0; i<bookingCount; ++i){
        const text = await myBookingCards.locator(".booking-ref").textContent();
        if((text?.trim() === bookingRef)){
            expect(await myBookingCards.nth(i).isVisible()).toBeTruthy();
            expect(await myBookingCards.nth(i).locator("h3").textContent() === eventTitle).toBeTruthy();
            break;
        }
    }

    // Step: 8
    await page.goto("https://eventhub.rahulshettyacademy.com/events")
    await events.first().isVisible();
    await expect(events.filter({hasText: eventTitle})).toBeVisible({timeout: 5000});
    
    let actualSeatsAvailableText: string | null = null;
    actualSeatsAvailableText = await events.filter({hasText: eventTitle}).filter({hasText: "seat"}).textContent();
    console.log(actualSeatsAvailableText);
    if (!actualSeatsAvailableText) {
        throw new Error(`Could not find seat count for event "${eventTitle}"`);
    }
    const actualSeatsAvailable = parseInt(actualSeatsAvailableText, 10);
    expect(actualSeatsAvailable).toBe(seatsAvailable - 1);
}
)