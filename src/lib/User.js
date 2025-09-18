'use strict';

class User {
  constructor(lck, userInfo) {
    this.lck = lck;
    this.userInfo = userInfo;
  }

  isAuthenticated() {
    return !!this.userInfo;
  }

  loggedInRecently() {
    const time = (30 * 60);

    if (!this.user) {
      return false;
    }

    if (process.env.ENV === 'qa') return this.lck.cookie_check_signature();

    if (this.lck.cookie_check_signature() !== true) {
      return false;
    }

    return this.lck.cookie_check_time_stamp(time);
  }

  isValidScrumb(scrumb) {
    let status = false;
    try {
      status = this.lck.cookie_check_crumb('verified_crumb', scrumb, null, true);
    } catch (err) {
      console.log('lck isValidScrumb Failed!');
    }
    return status;
  }

  issueScrumb() {
    try {
      return this.lck.cookie_issue_crumb('verified_crumb', null, true);
    } catch (err) {
      console.log('lck issue Scrumb Failed!');
    }
  }

  static getProfile(user) {
    if (user && user.userInfo) {
      console.log('USERINFO ', user.userInfo);
      return user.userInfo;
    } else {
      console.log('USERINFO null');
      return null;
    }
  }
}

module.exports = User;
