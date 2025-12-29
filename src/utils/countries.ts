// Country data with flag emojis and coordinates
export interface Country {
  code: string;
  name: string;
  flag: string;
  lat: number;
  lng: number;
}

export const countries: Country[] = [
  { code: 'AF', name: 'Afghanistan', flag: '🇦🇫', lat: 33.93911, lng: 67.709953 },
  { code: 'AL', name: 'Albania', flag: '🇦🇱', lat: 41.153332, lng: 20.168331 },
  { code: 'DZ', name: 'Algeria', flag: '🇩🇿', lat: 28.033886, lng: 1.659626 },
  { code: 'AD', name: 'Andorra', flag: '🇦🇩', lat: 42.546245, lng: 1.601554 },
  { code: 'AO', name: 'Angola', flag: '🇦🇴', lat: -11.202692, lng: 17.873887 },
  { code: 'AG', name: 'Antigua and Barbuda', flag: '🇦🇬', lat: 17.060816, lng: -61.796428 },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', lat: -38.416097, lng: -63.616672 },
  { code: 'AM', name: 'Armenia', flag: '🇦🇲', lat: 40.069099, lng: 45.038189 },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', lat: -25.274398, lng: 133.775136 },
  { code: 'AT', name: 'Austria', flag: '🇦🇹', lat: 47.516231, lng: 14.550072 },
  { code: 'AZ', name: 'Azerbaijan', flag: '🇦🇿', lat: 40.143105, lng: 47.576927 },
  { code: 'BS', name: 'Bahamas', flag: '🇧🇸', lat: 25.03428, lng: -77.39628 },
  { code: 'BH', name: 'Bahrain', flag: '🇧🇭', lat: 26.0667, lng: 50.5577 },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', lat: 23.684994, lng: 90.356331 },
  { code: 'BB', name: 'Barbados', flag: '🇧🇧', lat: 13.193887, lng: -59.543198 },
  { code: 'BY', name: 'Belarus', flag: '🇧🇾', lat: 53.709807, lng: 27.953389 },
  { code: 'BE', name: 'Belgium', flag: '🇧🇪', lat: 50.503887, lng: 4.469936 },
  { code: 'BZ', name: 'Belize', flag: '🇧🇿', lat: 17.189877, lng: -88.49765 },
  { code: 'BJ', name: 'Benin', flag: '🇧🇯', lat: 9.30769, lng: 2.315834 },
  { code: 'BT', name: 'Bhutan', flag: '🇧🇹', lat: 27.514162, lng: 90.433601 },
  { code: 'BO', name: 'Bolivia', flag: '🇧🇴', lat: -16.290154, lng: -63.588653 },
  { code: 'BA', name: 'Bosnia and Herzegovina', flag: '🇧🇦', lat: 43.915886, lng: 17.679076 },
  { code: 'BW', name: 'Botswana', flag: '🇧🇼', lat: -22.328474, lng: 24.684866 },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', lat: -14.235004, lng: -51.92528 },
  { code: 'BN', name: 'Brunei', flag: '🇧🇳', lat: 4.535277, lng: 114.727669 },
  { code: 'BG', name: 'Bulgaria', flag: '🇧🇬', lat: 42.733883, lng: 25.48583 },
  { code: 'BF', name: 'Burkina Faso', flag: '🇧🇫', lat: 12.238333, lng: -1.561593 },
  { code: 'BI', name: 'Burundi', flag: '🇧🇮', lat: -3.373056, lng: 29.918886 },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭', lat: 12.565679, lng: 104.990963 },
  { code: 'CM', name: 'Cameroon', flag: '🇨🇲', lat: 7.369722, lng: 12.354722 },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', lat: 56.130366, lng: -106.346771 },
  { code: 'CV', name: 'Cape Verde', flag: '🇨🇻', lat: 16.002082, lng: -24.013197 },
  { code: 'CF', name: 'Central African Republic', flag: '🇨🇫', lat: 6.611111, lng: 20.939444 },
  { code: 'TD', name: 'Chad', flag: '🇹🇩', lat: 15.454166, lng: 18.732207 },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', lat: -35.675147, lng: -71.542969 },
  { code: 'CN', name: 'China', flag: '🇨🇳', lat: 35.86166, lng: 104.195397 },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', lat: 4.570868, lng: -74.297333 },
  { code: 'KM', name: 'Comoros', flag: '🇰🇲', lat: -11.875001, lng: 43.872219 },
  { code: 'CG', name: 'Congo', flag: '🇨🇬', lat: -0.228021, lng: 15.827659 },
  { code: 'CD', name: 'Congo (DRC)', flag: '🇨🇩', lat: -4.038333, lng: 21.758664 },
  { code: 'CR', name: 'Costa Rica', flag: '🇨🇷', lat: 9.748917, lng: -83.753428 },
  { code: 'HR', name: 'Croatia', flag: '🇭🇷', lat: 45.1, lng: 15.2 },
  { code: 'CU', name: 'Cuba', flag: '🇨🇺', lat: 21.521757, lng: -77.781167 },
  { code: 'CY', name: 'Cyprus', flag: '🇨🇾', lat: 35.126413, lng: 33.429859 },
  { code: 'CZ', name: 'Czech Republic', flag: '🇨🇿', lat: 49.817492, lng: 15.472962 },
  { code: 'DK', name: 'Denmark', flag: '🇩🇰', lat: 56.26392, lng: 9.501785 },
  { code: 'DJ', name: 'Djibouti', flag: '🇩🇯', lat: 11.825138, lng: 42.590275 },
  { code: 'DM', name: 'Dominica', flag: '🇩🇲', lat: 15.414999, lng: -61.370976 },
  { code: 'DO', name: 'Dominican Republic', flag: '🇩🇴', lat: 18.735693, lng: -70.162651 },
  { code: 'EC', name: 'Ecuador', flag: '🇪🇨', lat: -1.831239, lng: -78.183406 },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', lat: 26.820553, lng: 30.802498 },
  { code: 'SV', name: 'El Salvador', flag: '🇸🇻', lat: 13.794185, lng: -88.89653 },
  { code: 'GQ', name: 'Equatorial Guinea', flag: '🇬🇶', lat: 1.650801, lng: 10.267895 },
  { code: 'ER', name: 'Eritrea', flag: '🇪🇷', lat: 15.179384, lng: 39.782334 },
  { code: 'EE', name: 'Estonia', flag: '🇪🇪', lat: 58.595272, lng: 25.013607 },
  { code: 'SZ', name: 'Eswatini', flag: '🇸🇿', lat: -26.522503, lng: 31.465866 },
  { code: 'ET', name: 'Ethiopia', flag: '🇪🇹', lat: 9.145, lng: 40.489673 },
  { code: 'FJ', name: 'Fiji', flag: '🇫🇯', lat: -17.713371, lng: 178.065032 },
  { code: 'FI', name: 'Finland', flag: '🇫🇮', lat: 61.92411, lng: 25.748151 },
  { code: 'FR', name: 'France', flag: '🇫🇷', lat: 46.227638, lng: 2.213749 },
  { code: 'GA', name: 'Gabon', flag: '🇬🇦', lat: -0.803689, lng: 11.609444 },
  { code: 'GM', name: 'Gambia', flag: '🇬🇲', lat: 13.443182, lng: -15.310139 },
  { code: 'GE', name: 'Georgia', flag: '🇬🇪', lat: 42.315407, lng: 43.356892 },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', lat: 51.165691, lng: 10.451526 },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭', lat: 7.946527, lng: -1.023194 },
  { code: 'GR', name: 'Greece', flag: '🇬🇷', lat: 39.074208, lng: 21.824312 },
  { code: 'GD', name: 'Grenada', flag: '🇬🇩', lat: 12.262776, lng: -61.604171 },
  { code: 'GT', name: 'Guatemala', flag: '🇬🇹', lat: 15.783471, lng: -90.230759 },
  { code: 'GN', name: 'Guinea', flag: '🇬🇳', lat: 9.945587, lng: -9.696645 },
  { code: 'GW', name: 'Guinea-Bissau', flag: '🇬🇼', lat: 11.803749, lng: -15.180413 },
  { code: 'GY', name: 'Guyana', flag: '🇬🇾', lat: 4.860416, lng: -58.93018 },
  { code: 'HT', name: 'Haiti', flag: '🇭🇹', lat: 18.971187, lng: -72.285215 },
  { code: 'HN', name: 'Honduras', flag: '🇭🇳', lat: 15.199999, lng: -86.241905 },
  { code: 'HU', name: 'Hungary', flag: '🇭🇺', lat: 47.162494, lng: 19.503304 },
  { code: 'IS', name: 'Iceland', flag: '🇮🇸', lat: 64.963051, lng: -19.020835 },
  { code: 'IN', name: 'India', flag: '🇮🇳', lat: 20.593684, lng: 78.96288 },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', lat: -0.789275, lng: 113.921327 },
  { code: 'IR', name: 'Iran', flag: '🇮🇷', lat: 32.427908, lng: 53.688046 },
  { code: 'IQ', name: 'Iraq', flag: '🇮🇶', lat: 33.223191, lng: 43.679291 },
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', lat: 53.41291, lng: -8.24389 },
  { code: 'IL', name: 'Israel', flag: '🇮🇱', lat: 31.046051, lng: 34.851612 },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', lat: 41.87194, lng: 12.56738 },
  { code: 'CI', name: 'Ivory Coast', flag: '🇨🇮', lat: 7.539989, lng: -5.54708 },
  { code: 'JM', name: 'Jamaica', flag: '🇯🇲', lat: 18.109581, lng: -77.297508 },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', lat: 36.204824, lng: 138.252924 },
  { code: 'JO', name: 'Jordan', flag: '🇯🇴', lat: 30.585164, lng: 36.238414 },
  { code: 'KZ', name: 'Kazakhstan', flag: '🇰🇿', lat: 48.019573, lng: 66.923684 },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', lat: -0.023559, lng: 37.906193 },
  { code: 'KI', name: 'Kiribati', flag: '🇰🇮', lat: -3.370417, lng: -168.734039 },
  { code: 'KP', name: 'North Korea', flag: '🇰🇵', lat: 40.339852, lng: 127.510093 },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', lat: 35.907757, lng: 127.766922 },
  { code: 'KW', name: 'Kuwait', flag: '🇰🇼', lat: 29.31166, lng: 47.481766 },
  { code: 'KG', name: 'Kyrgyzstan', flag: '🇰🇬', lat: 41.20438, lng: 74.766098 },
  { code: 'LA', name: 'Laos', flag: '🇱🇦', lat: 19.85627, lng: 102.495496 },
  { code: 'LV', name: 'Latvia', flag: '🇱🇻', lat: 56.879635, lng: 24.603189 },
  { code: 'LB', name: 'Lebanon', flag: '🇱🇧', lat: 33.854721, lng: 35.862285 },
  { code: 'LS', name: 'Lesotho', flag: '🇱🇸', lat: -29.609988, lng: 28.233608 },
  { code: 'LR', name: 'Liberia', flag: '🇱🇷', lat: 6.428055, lng: -9.429499 },
  { code: 'LY', name: 'Libya', flag: '🇱🇾', lat: 26.3351, lng: 17.228331 },
  { code: 'LI', name: 'Liechtenstein', flag: '🇱🇮', lat: 47.166, lng: 9.555373 },
  { code: 'LT', name: 'Lithuania', flag: '🇱🇹', lat: 55.169438, lng: 23.881275 },
  { code: 'LU', name: 'Luxembourg', flag: '🇱🇺', lat: 49.815273, lng: 6.129583 },
  { code: 'MG', name: 'Madagascar', flag: '🇲🇬', lat: -18.766947, lng: 46.869107 },
  { code: 'MW', name: 'Malawi', flag: '🇲🇼', lat: -13.254308, lng: 34.301525 },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', lat: 4.210484, lng: 101.975766 },
  { code: 'MV', name: 'Maldives', flag: '🇲🇻', lat: 3.202778, lng: 73.22068 },
  { code: 'ML', name: 'Mali', flag: '🇲🇱', lat: 17.570692, lng: -3.996166 },
  { code: 'MT', name: 'Malta', flag: '🇲🇹', lat: 35.937496, lng: 14.375416 },
  { code: 'MH', name: 'Marshall Islands', flag: '🇲🇭', lat: 7.131474, lng: 171.184478 },
  { code: 'MR', name: 'Mauritania', flag: '🇲🇷', lat: 21.00789, lng: -10.940835 },
  { code: 'MU', name: 'Mauritius', flag: '🇲🇺', lat: -20.348404, lng: 57.552152 },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', lat: 23.634501, lng: -102.552784 },
  { code: 'FM', name: 'Micronesia', flag: '🇫🇲', lat: 7.425554, lng: 150.550812 },
  { code: 'MD', name: 'Moldova', flag: '🇲🇩', lat: 47.411631, lng: 28.369885 },
  { code: 'MC', name: 'Monaco', flag: '🇲🇨', lat: 43.750298, lng: 7.412841 },
  { code: 'MN', name: 'Mongolia', flag: '🇲🇳', lat: 46.862496, lng: 103.846656 },
  { code: 'ME', name: 'Montenegro', flag: '🇲🇪', lat: 42.708678, lng: 19.37439 },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', lat: 31.791702, lng: -7.09262 },
  { code: 'MZ', name: 'Mozambique', flag: '🇲🇿', lat: -18.665695, lng: 35.529562 },
  { code: 'MM', name: 'Myanmar', flag: '🇲🇲', lat: 21.913965, lng: 95.956223 },
  { code: 'NA', name: 'Namibia', flag: '🇳🇦', lat: -22.95764, lng: 18.49041 },
  { code: 'NR', name: 'Nauru', flag: '🇳🇷', lat: -0.522778, lng: 166.931503 },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵', lat: 28.394857, lng: 84.124008 },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', lat: 52.132633, lng: 5.291266 },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', lat: -40.900557, lng: 174.885971 },
  { code: 'NI', name: 'Nicaragua', flag: '🇳🇮', lat: 12.865416, lng: -85.207229 },
  { code: 'NE', name: 'Niger', flag: '🇳🇪', lat: 17.607789, lng: 8.081666 },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', lat: 9.081999, lng: 8.675277 },
  { code: 'MK', name: 'North Macedonia', flag: '🇲🇰', lat: 41.512386, lng: 21.744019 },
  { code: 'NO', name: 'Norway', flag: '🇳🇴', lat: 60.472024, lng: 8.468946 },
  { code: 'OM', name: 'Oman', flag: '🇴🇲', lat: 21.512583, lng: 55.923255 },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', lat: 30.375321, lng: 69.345116 },
  { code: 'PW', name: 'Palau', flag: '🇵🇼', lat: 7.51498, lng: 134.58252 },
  { code: 'PS', name: 'Palestine', flag: '🇵🇸', lat: 31.952162, lng: 35.233154 },
  { code: 'PA', name: 'Panama', flag: '🇵🇦', lat: 8.537981, lng: -80.782127 },
  { code: 'PG', name: 'Papua New Guinea', flag: '🇵🇬', lat: -6.314993, lng: 143.95555 },
  { code: 'PY', name: 'Paraguay', flag: '🇵🇾', lat: -23.442503, lng: -58.443832 },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', lat: -9.189967, lng: -75.015152 },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', lat: 12.879721, lng: 121.774017 },
  { code: 'PL', name: 'Poland', flag: '🇵🇱', lat: 51.919438, lng: 19.145136 },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', lat: 39.399872, lng: -8.224454 },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦', lat: 25.354826, lng: 51.183884 },
  { code: 'RO', name: 'Romania', flag: '🇷🇴', lat: 45.943161, lng: 24.96676 },
  { code: 'RU', name: 'Russia', flag: '🇷🇺', lat: 61.52401, lng: 105.318756 },
  { code: 'RW', name: 'Rwanda', flag: '🇷🇼', lat: -1.940278, lng: 29.873888 },
  { code: 'KN', name: 'Saint Kitts and Nevis', flag: '🇰🇳', lat: 17.357822, lng: -62.782998 },
  { code: 'LC', name: 'Saint Lucia', flag: '🇱🇨', lat: 13.909444, lng: -60.978893 },
  { code: 'VC', name: 'Saint Vincent and the Grenadines', flag: '🇻🇨', lat: 12.984305, lng: -61.287228 },
  { code: 'WS', name: 'Samoa', flag: '🇼🇸', lat: -13.759029, lng: -172.104629 },
  { code: 'SM', name: 'San Marino', flag: '🇸🇲', lat: 43.94236, lng: 12.457777 },
  { code: 'ST', name: 'Sao Tome and Principe', flag: '🇸🇹', lat: 0.18636, lng: 6.613081 },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', lat: 23.885942, lng: 45.079162 },
  { code: 'SN', name: 'Senegal', flag: '🇸🇳', lat: 14.497401, lng: -14.452362 },
  { code: 'RS', name: 'Serbia', flag: '🇷🇸', lat: 44.016521, lng: 21.005859 },
  { code: 'SC', name: 'Seychelles', flag: '🇸🇨', lat: -4.679574, lng: 55.491977 },
  { code: 'SL', name: 'Sierra Leone', flag: '🇸🇱', lat: 8.460555, lng: -11.779889 },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', lat: 1.352083, lng: 103.819836 },
  { code: 'SK', name: 'Slovakia', flag: '🇸🇰', lat: 48.669026, lng: 19.699024 },
  { code: 'SI', name: 'Slovenia', flag: '🇸🇮', lat: 46.151241, lng: 14.995463 },
  { code: 'SB', name: 'Solomon Islands', flag: '🇸🇧', lat: -9.64571, lng: 160.156194 },
  { code: 'SO', name: 'Somalia', flag: '🇸🇴', lat: 5.152149, lng: 46.199616 },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', lat: -30.559482, lng: 22.937506 },
  { code: 'SS', name: 'South Sudan', flag: '🇸🇸', lat: 6.876991, lng: 31.306978 },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', lat: 40.463667, lng: -3.74922 },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', lat: 7.873054, lng: 80.771797 },
  { code: 'SD', name: 'Sudan', flag: '🇸🇩', lat: 12.862807, lng: 30.217636 },
  { code: 'SR', name: 'Suriname', flag: '🇸🇷', lat: 3.919305, lng: -56.027783 },
  { code: 'SE', name: 'Sweden', flag: '🇸🇪', lat: 60.128161, lng: 18.643501 },
  { code: 'CH', name: 'Switzerland', flag: '🇨🇭', lat: 46.818188, lng: 8.227512 },
  { code: 'SY', name: 'Syria', flag: '🇸🇾', lat: 34.802075, lng: 38.996815 },
  { code: 'TW', name: 'Taiwan', flag: '🇹🇼', lat: 23.69781, lng: 120.960515 },
  { code: 'TJ', name: 'Tajikistan', flag: '🇹🇯', lat: 38.861034, lng: 71.276093 },
  { code: 'TZ', name: 'Tanzania', flag: '🇹🇿', lat: -6.369028, lng: 34.888822 },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', lat: 15.870032, lng: 100.992541 },
  { code: 'TL', name: 'Timor-Leste', flag: '🇹🇱', lat: -8.874217, lng: 125.727539 },
  { code: 'TG', name: 'Togo', flag: '🇹🇬', lat: 8.619543, lng: 0.824782 },
  { code: 'TO', name: 'Tonga', flag: '🇹🇴', lat: -21.178986, lng: -175.198242 },
  { code: 'TT', name: 'Trinidad and Tobago', flag: '🇹🇹', lat: 10.691803, lng: -61.222503 },
  { code: 'TN', name: 'Tunisia', flag: '🇹🇳', lat: 33.886917, lng: 9.537499 },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', lat: 38.963745, lng: 35.243322 },
  { code: 'TM', name: 'Turkmenistan', flag: '🇹🇲', lat: 38.969719, lng: 59.556278 },
  { code: 'TV', name: 'Tuvalu', flag: '🇹🇻', lat: -7.109535, lng: 177.64933 },
  { code: 'UG', name: 'Uganda', flag: '🇺🇬', lat: 1.373333, lng: 32.290275 },
  { code: 'UA', name: 'Ukraine', flag: '🇺🇦', lat: 48.379433, lng: 31.16558 },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', lat: 23.424076, lng: 53.847818 },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', lat: 55.378051, lng: -3.435973 },
  { code: 'US', name: 'United States', flag: '🇺🇸', lat: 37.09024, lng: -95.712891 },
  { code: 'UY', name: 'Uruguay', flag: '🇺🇾', lat: -32.522779, lng: -55.765835 },
  { code: 'UZ', name: 'Uzbekistan', flag: '🇺🇿', lat: 41.377491, lng: 64.585262 },
  { code: 'VU', name: 'Vanuatu', flag: '🇻🇺', lat: -15.376706, lng: 166.959158 },
  { code: 'VA', name: 'Vatican City', flag: '🇻🇦', lat: 41.902916, lng: 12.453389 },
  { code: 'VE', name: 'Venezuela', flag: '🇻🇪', lat: 6.42375, lng: -66.58973 },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', lat: 14.058324, lng: 108.277199 },
  { code: 'YE', name: 'Yemen', flag: '🇾🇪', lat: 15.552727, lng: 48.516388 },
  { code: 'ZM', name: 'Zambia', flag: '🇿🇲', lat: -13.133897, lng: 27.849332 },
  { code: 'ZW', name: 'Zimbabwe', flag: '🇿🇼', lat: -19.015438, lng: 29.154857 },
];

// Get country by code
export const getCountryByCode = (code: string): Country | undefined => {
  return countries.find(c => c.code === code);
};

// Search countries by name
export const searchCountries = (query: string): Country[] => {
  const lowerQuery = query.toLowerCase();
  return countries.filter(c => 
    c.name.toLowerCase().includes(lowerQuery) ||
    c.code.toLowerCase().includes(lowerQuery)
  );
};

// Format country for display
export const formatCountryOption = (country: Country): string => {
  return `${country.flag} ${country.name}`;
};

// Random sunrise destinations with fun facts
export interface SurpriseDestination {
  city: string;
  country: string;
  countryCode: string;
  lat: number;
  lng: number;
  funFact: string;
}

export const surpriseDestinations: SurpriseDestination[] = [
  {
    city: 'Tromsø',
    country: 'Norway',
    countryCode: 'NO',
    lat: 69.6496,
    lng: 18.9560,
    funFact: "In Tromsø, the sun doesn't set for about 2 months in summer - the famous Midnight Sun!"
  },
  {
    city: 'Reykjavik',
    country: 'Iceland',
    countryCode: 'IS',
    lat: 64.1466,
    lng: -21.9426,
    funFact: "In June, Reykjavik experiences nearly 24 hours of daylight, with the sun barely dipping below the horizon."
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    lat: 35.6762,
    lng: 139.6503,
    funFact: "Japan is known as the 'Land of the Rising Sun' - its name Nihon literally means 'origin of the sun'."
  },
  {
    city: 'Santorini',
    country: 'Greece',
    countryCode: 'GR',
    lat: 36.3932,
    lng: 25.4615,
    funFact: "Santorini's caldera creates one of the world's most photographed sunsets - but the sunrises over the Aegean are equally magical!"
  },
  {
    city: 'Machu Picchu',
    country: 'Peru',
    countryCode: 'PE',
    lat: -13.1631,
    lng: -72.5450,
    funFact: "The Intihuatana stone at Machu Picchu was designed to 'tie' the sun at the equinoxes - the Incas were master astronomers."
  },
  {
    city: 'Bagan',
    country: 'Myanmar',
    countryCode: 'MM',
    lat: 21.1717,
    lng: 94.8585,
    funFact: "Watch sunrise over 2,000+ ancient temples and pagodas - best experienced from a hot air balloon!"
  },
  {
    city: 'Cape Town',
    country: 'South Africa',
    countryCode: 'ZA',
    lat: -33.9249,
    lng: 18.4241,
    funFact: "Lion's Head offers a magical sunrise hike where you can watch the sun illuminate Table Mountain."
  },
  {
    city: 'Uluru',
    country: 'Australia',
    countryCode: 'AU',
    lat: -25.3444,
    lng: 131.0369,
    funFact: "Uluru changes color dramatically at sunrise, shifting from black to deep purple to fiery red as the sun rises."
  },
  {
    city: 'Angkor Wat',
    country: 'Cambodia',
    countryCode: 'KH',
    lat: 13.4125,
    lng: 103.8670,
    funFact: "Angkor Wat is precisely aligned so the sun rises directly over the central tower during spring equinox."
  },
  {
    city: 'Grand Canyon',
    country: 'United States',
    countryCode: 'US',
    lat: 36.0544,
    lng: -112.1401,
    funFact: "The canyon's layers reveal 2 billion years of Earth's history, illuminated spectacularly at sunrise."
  },
  {
    city: 'Masai Mara',
    country: 'Kenya',
    countryCode: 'KE',
    lat: -1.4061,
    lng: 35.0178,
    funFact: "African savanna sunrises are legendary - watch wildlife silhouettes against the golden sky."
  },
  {
    city: 'Ha Long Bay',
    country: 'Vietnam',
    countryCode: 'VN',
    lat: 20.9101,
    lng: 107.1839,
    funFact: "Over 1,600 limestone karsts emerge from the mist at sunrise like dragon's teeth."
  },
  {
    city: 'Svalbard',
    country: 'Norway',
    countryCode: 'NO',
    lat: 78.2253,
    lng: 15.6343,
    funFact: "Svalbard experiences polar night (no sunrise) for 4 months, then polar day (no sunset) for 4 months!"
  },
  {
    city: 'Queenstown',
    country: 'New Zealand',
    countryCode: 'NZ',
    lat: -45.0312,
    lng: 168.6626,
    funFact: "New Zealand is one of the first places on Earth to see each new day's sunrise!"
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    lat: 25.2048,
    lng: 55.2708,
    funFact: "Watch sunrise from the Burj Khalifa's 148th floor - you can see the sun rise twice by taking the elevator down!"
  },
];

// Get a random surprise destination
export const getRandomDestination = (): SurpriseDestination => {
  return surpriseDestinations[Math.floor(Math.random() * surpriseDestinations.length)];
};

// Continent mapping for journey statistics
export const continentByCountry: Record<string, string> = {
  // Africa
  'DZ': 'Africa', 'AO': 'Africa', 'BJ': 'Africa', 'BW': 'Africa', 'BF': 'Africa',
  'BI': 'Africa', 'CM': 'Africa', 'CV': 'Africa', 'CF': 'Africa', 'TD': 'Africa',
  'KM': 'Africa', 'CG': 'Africa', 'CD': 'Africa', 'DJ': 'Africa', 'EG': 'Africa',
  'GQ': 'Africa', 'ER': 'Africa', 'SZ': 'Africa', 'ET': 'Africa', 'GA': 'Africa',
  'GM': 'Africa', 'GH': 'Africa', 'GN': 'Africa', 'GW': 'Africa', 'CI': 'Africa',
  'KE': 'Africa', 'LS': 'Africa', 'LR': 'Africa', 'LY': 'Africa', 'MG': 'Africa',
  'MW': 'Africa', 'ML': 'Africa', 'MR': 'Africa', 'MU': 'Africa', 'MA': 'Africa',
  'MZ': 'Africa', 'NA': 'Africa', 'NE': 'Africa', 'NG': 'Africa', 'RW': 'Africa',
  'ST': 'Africa', 'SN': 'Africa', 'SC': 'Africa', 'SL': 'Africa', 'SO': 'Africa',
  'ZA': 'Africa', 'SS': 'Africa', 'SD': 'Africa', 'TZ': 'Africa', 'TG': 'Africa',
  'TN': 'Africa', 'UG': 'Africa', 'ZM': 'Africa', 'ZW': 'Africa',
  // Asia
  'AF': 'Asia', 'AM': 'Asia', 'AZ': 'Asia', 'BH': 'Asia', 'BD': 'Asia',
  'BT': 'Asia', 'BN': 'Asia', 'KH': 'Asia', 'CN': 'Asia', 'GE': 'Asia',
  'IN': 'Asia', 'ID': 'Asia', 'IR': 'Asia', 'IQ': 'Asia', 'IL': 'Asia',
  'JP': 'Asia', 'JO': 'Asia', 'KZ': 'Asia', 'KW': 'Asia', 'KG': 'Asia',
  'LA': 'Asia', 'LB': 'Asia', 'MY': 'Asia', 'MV': 'Asia', 'MN': 'Asia',
  'MM': 'Asia', 'NP': 'Asia', 'KP': 'Asia', 'OM': 'Asia', 'PK': 'Asia',
  'PS': 'Asia', 'PH': 'Asia', 'QA': 'Asia', 'SA': 'Asia', 'SG': 'Asia',
  'KR': 'Asia', 'LK': 'Asia', 'SY': 'Asia', 'TW': 'Asia', 'TJ': 'Asia',
  'TH': 'Asia', 'TL': 'Asia', 'TR': 'Asia', 'TM': 'Asia', 'AE': 'Asia',
  'UZ': 'Asia', 'VN': 'Asia', 'YE': 'Asia',
  // Europe
  'AL': 'Europe', 'AD': 'Europe', 'AT': 'Europe', 'BY': 'Europe', 'BE': 'Europe',
  'BA': 'Europe', 'BG': 'Europe', 'HR': 'Europe', 'CY': 'Europe', 'CZ': 'Europe',
  'DK': 'Europe', 'EE': 'Europe', 'FI': 'Europe', 'FR': 'Europe', 'DE': 'Europe',
  'GR': 'Europe', 'HU': 'Europe', 'IS': 'Europe', 'IE': 'Europe', 'IT': 'Europe',
  'LV': 'Europe', 'LI': 'Europe', 'LT': 'Europe', 'LU': 'Europe', 'MT': 'Europe',
  'MD': 'Europe', 'MC': 'Europe', 'ME': 'Europe', 'NL': 'Europe', 'MK': 'Europe',
  'NO': 'Europe', 'PL': 'Europe', 'PT': 'Europe', 'RO': 'Europe', 'RU': 'Europe',
  'SM': 'Europe', 'RS': 'Europe', 'SK': 'Europe', 'SI': 'Europe', 'ES': 'Europe',
  'SE': 'Europe', 'CH': 'Europe', 'UA': 'Europe', 'GB': 'Europe', 'VA': 'Europe',
  // North America
  'AG': 'North America', 'BS': 'North America', 'BB': 'North America', 'BZ': 'North America',
  'CA': 'North America', 'CR': 'North America', 'CU': 'North America', 'DM': 'North America',
  'DO': 'North America', 'SV': 'North America', 'GD': 'North America', 'GT': 'North America',
  'HT': 'North America', 'HN': 'North America', 'JM': 'North America', 'MX': 'North America',
  'NI': 'North America', 'PA': 'North America', 'KN': 'North America', 'LC': 'North America',
  'VC': 'North America', 'TT': 'North America', 'US': 'North America',
  // South America
  'AR': 'South America', 'BO': 'South America', 'BR': 'South America', 'CL': 'South America',
  'CO': 'South America', 'EC': 'South America', 'GY': 'South America', 'PY': 'South America',
  'PE': 'South America', 'SR': 'South America', 'UY': 'South America', 'VE': 'South America',
  // Oceania
  'AU': 'Oceania', 'FJ': 'Oceania', 'KI': 'Oceania', 'MH': 'Oceania', 'FM': 'Oceania',
  'NR': 'Oceania', 'NZ': 'Oceania', 'PW': 'Oceania', 'PG': 'Oceania', 'WS': 'Oceania',
  'SB': 'Oceania', 'TO': 'Oceania', 'TV': 'Oceania', 'VU': 'Oceania',
};
