import Time "mo:core/Time";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Order "mo:core/Order";

actor {
  type Gender = { #male; #female; #other };
  type PassType = { #basic; #premium };

  type ParticipantRegistration = {
    studentName : Text;
    schoolClass : Nat;
    age : Nat;
    gender : Gender;
    schoolName : Text;
    branch : Text;
    parentName : Text;
    phoneNumber : Text;
    whatsappNumber : Text;
    selectedActivities : [Text];
    extraParentsCount : Nat;
    registrationFee : Nat;
    timestamp : Int;
  };

  module ParticipantRegistration {
    public func compare(reg1 : ParticipantRegistration, reg2 : ParticipantRegistration) : Order.Order {
      Int.compare(reg1.timestamp, reg2.timestamp);
    };
  };

  type ParentPassBooking = {
    parentName : Text;
    phoneNumber : Text;
    passType : PassType;
    numberOfEntries : Nat;
    childName : ?Text;
    schoolName : ?Text;
    passPrice : Nat;
    timestamp : Int;
  };

  module ParentPassBooking {
    public func compare(booking1 : ParentPassBooking, booking2 : ParentPassBooking) : Order.Order {
      Int.compare(booking1.timestamp, booking2.timestamp);
    };
  };

  let participantRegistrations = Map.empty<Nat, ParticipantRegistration>();
  let parentPassBookings = Map.empty<Nat, ParentPassBooking>();

  var nextParticipantId = 0;
  var nextParentPassId = 0;

  public shared ({ caller }) func submitParticipantRegistration(registration : ParticipantRegistration) : async Nat {
    let id = nextParticipantId;
    let newRegistration : ParticipantRegistration = {
      registration with
      timestamp = Time.now();
    };

    participantRegistrations.add(id, newRegistration);
    nextParticipantId += 1;
    id;
  };

  public shared ({ caller }) func submitParentPassBooking(booking : ParentPassBooking) : async Nat {
    let id = nextParentPassId;
    let newBooking : ParentPassBooking = {
      booking with
      timestamp = Time.now();
    };

    parentPassBookings.add(id, newBooking);
    nextParentPassId += 1;
    id;
  };

  public query ({ caller }) func getAllParticipantRegistrations() : async [ParticipantRegistration] {
    participantRegistrations.values().toArray().sort();
  };

  public query ({ caller }) func getAllParentPassBookings() : async [ParentPassBooking] {
    parentPassBookings.values().toArray().sort();
  };

  public query ({ caller }) func getTotalRegistrationCounts() : async {
    participantRegistrations : Nat;
    parentPassBookings : Nat;
  } {
    {
      participantRegistrations = participantRegistrations.size();
      parentPassBookings = parentPassBookings.size();
    };
  };
};
