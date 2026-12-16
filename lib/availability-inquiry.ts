import { format, parseISO } from "date-fns";
import {
  AIRBNB_ROOM_LINKS,
  BOOKING_COM_URL,
  PROPERTY_CONTACT,
} from "@/data/data";
import type {
  AvailabilitySearchInput,
  InquiryActionLinks,
  RoomCombination,
  SuiteId,
} from "@/types/availability";

function formatInquiryDate(isoDate: string): string {
  return format(parseISO(isoDate), "MMM d, yyyy");
}

function getWhatsAppPhone(): string {
  return PROPERTY_CONTACT.phone.replace(/[^\d]/g, "");
}

function distributeGuests(totalGuests: number, suiteIds: SuiteId[]): Record<SuiteId, number> {
  const allocation = {} as Record<SuiteId, number>;
  let remaining = totalGuests;

  for (const suiteId of suiteIds) {
    const guests = Math.min(2, Math.max(0, remaining));
    allocation[suiteId] = guests;
    remaining -= guests;
  }

  // If anything remains (shouldn't given validation), put it on last suite.
  if (remaining > 0 && suiteIds.length > 0) {
    const last = suiteIds[suiteIds.length - 1];
    allocation[last] = (allocation[last] ?? 0) + remaining;
  }

  return allocation;
}

export function buildInquiryLinks(
  query: AvailabilitySearchInput,
  combination: RoomCombination
): InquiryActionLinks {
  const checkInLabel = formatInquiryDate(query.checkIn);
  const checkOutLabel = formatInquiryDate(query.checkOut);
  const guestLabel = `${query.guests} ${query.guests === 1 ? "guest" : "guests"}`;

  const message = `Hi Coastal Suites Weligama, I would like to inquire about *${combination.label}* for *${guestLabel}*, from *${checkInLabel}* to *${checkOutLabel}*. Is it available?`;
  const whatsappHref = `https://wa.me/${getWhatsAppPhone()}?text=${encodeURIComponent(message)}`;

  const bookingUrl = new URL(BOOKING_COM_URL);
  bookingUrl.searchParams.set("checkin", query.checkIn);
  bookingUrl.searchParams.set("checkout", query.checkOut);
  bookingUrl.searchParams.set("group_adults", String(query.guests));
  bookingUrl.searchParams.set("group_children", "0");
  bookingUrl.searchParams.set("no_rooms", String(combination.suiteIds.length));
  bookingUrl.searchParams.set("req_adults", String(query.guests));
  bookingUrl.searchParams.set("req_children", "0");

  const guestAllocation = distributeGuests(query.guests, combination.suiteIds);

  const airbnbLinks = combination.suiteIds.map((suiteId, index) => {
    const room = AIRBNB_ROOM_LINKS.find((link) => link.key === suiteId);
    const baseHref = room?.href ?? AIRBNB_ROOM_LINKS[0]?.href ?? "https://www.airbnb.com/";
    const url = new URL(baseHref);

    url.searchParams.set("check_in", query.checkIn);
    url.searchParams.set("check_out", query.checkOut);
    url.searchParams.set("adults", String(guestAllocation[suiteId] ?? Math.min(2, query.guests)));
    url.searchParams.set("children", "0");
    url.searchParams.set("infants", "0");
    url.searchParams.set("pets", "0");

    return {
      suiteId,
      label:
        combination.suiteIds.length === 1
          ? "Airbnb"
          : `Airbnb · Suite ${index + 1}`,
      href: url.toString(),
    };
  });

  return {
    whatsappHref,
    bookingHref: bookingUrl.toString(),
    airbnbLinks,
  };
}
