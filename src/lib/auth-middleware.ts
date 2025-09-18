'use strict';

const LCK = require('lck/lck');
const User = require('./User.js');

module.exports = function (req: any, res: any, next: any) {
  const lck = new LCK();
  lck.DEBUG = false;
  lck.cookie_init_header(req.headers);

  const getUser = function () {
    if (lck.cookie_check_signature() && lck.cookie_check_time_stamp()) {
      return new User(lck, {
        login: lck.cookie_get_login(),
        id: lck.cookie_get_id(),
        alias: lck.cookie_get_alias(),
        regweek: lck.cookie_get_regweek(),
        status: lck.cookie_get_status(),
        YUID: lck.cookie_get_yuid(),
        proxyUser: lck.cookie_get_proxyuser(),
        partner: lck.cookie_get_partner(),
        channel: lck.cookie_get_channel(),
      });
    }

    return new User(lck);
  };

  req.user = getUser();
  if (req.user && req.user.userInfo && req.user.userInfo.YUID) {
    req.user.YUID = req.user.userInfo.YUID; // For compatibility with other YSB modules
  }
  req.session.user = getUser();

  req.loggedInRecently = function () {
    const time = 30 * 60;

    if (!req.user.YUID) {
      return false;
    }

    lck.cookie_init_header(req.headers);
    if (process.env.ENV === 'qa') return lck.cookie_check_signature();
    if (lck.cookie_check_signature() !== true) {
      return false;
    }
    return lck.cookie_check_time_stamp(time);
  };

  next();
};
