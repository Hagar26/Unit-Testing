export default {
  spec_dir: "spec",
  spec_files: [
    "**/*[sS]pec.?(m)js"//glob
  ],
  helpers: [
    "helpers/**/*.?(m)js"
  ],
  env: {
    stopSpecOnExpectationFailure: true,
    random: false,
    forbidDuplicateNames: true
  }
}
