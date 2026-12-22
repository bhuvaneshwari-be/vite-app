
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const schema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid Email").required("Email is required"),
    age: Yup.number()
        .transform((value, originalValue) => originalValue === "" ? undefined : value)
        .typeError("Age must be a number")
        .min(18, "Age must be 18 or above")
        .required("Age is required"),
    phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
        .required("Phone number is required"),
    password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required")
});

export default function FormikYupForms() {

    return (
        <div className="bg-light min-vh-100 py-5">

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-md-9 col-lg-7">

                        <div className="card shadow border-0 rounded-4">

                            <div className="card-header bg-primary text-white text-center py-4 rounded-top-4">

                                <h2 className="mb-1">Create Account</h2>

                                <p className="mb-0">
                                    Fill in your details to register
                                </p>

                            </div>

                            <div className="card-body p-4 p-md-5">

                                <Formik
                                    initialValues={{
                                        name: "",
                                        email: "",
                                        age: "",
                                        phone: "",
                                        password: ""
                                    }}

                                    validationSchema={schema}

                                    onSubmit={(values) => {
                                        alert("Form Submitted Successfully!");
                                        console.log(values);
                                    }}
                                >

                                    <Form>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">
                                                Full Name
                                            </label>

                                            <Field
                                                name="name"
                                                placeholder="Enter your name"
                                                className="form-control"
                                            />

                                            <ErrorMessage
                                                name="name"
                                                component="div"
                                                className="text-danger small mt-1"
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label fw-semibold">
                                                Email Address
                                            </label>

                                            <Field
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email"
                                                className="form-control"
                                            />

                                            <ErrorMessage
                                                name="email"
                                                component="div"
                                                className="text-danger small mt-1"
                                            />
                                        </div>

                                        <div className="row">

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-semibold">
                                                    Age
                                                </label>

                                                <Field
                                                    type="number"
                                                    name="age"
                                                    placeholder="Enter your age"
                                                    className="form-control"
                                                />

                                                <ErrorMessage
                                                    name="age"
                                                    component="div"
                                                    className="text-danger small mt-1"
                                                />
                                            </div>

                                            <div className="col-md-6 mb-3">
                                                <label className="form-label fw-semibold">
                                                    Phone Number
                                                </label>

                                                <Field
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="10-digit number"
                                                    className="form-control"
                                                />

                                                <ErrorMessage
                                                    name="phone"
                                                    component="div"
                                                    className="text-danger small mt-1"
                                                />
                                            </div>

                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label fw-semibold">
                                                Password
                                            </label>

                                            <Field
                                                type="password"
                                                name="password"
                                                placeholder="Create a password"
                                                className="form-control"
                                            />

                                            <ErrorMessage
                                                name="password"
                                                component="div"
                                                className="text-danger small mt-1"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-primary w-100 py-2 fw-semibold"
                                        >
                                            Create Account
                                        </button>

                                    </Form>

                                </Formik>

                            </div>

                            <div className="card-footer bg-white text-center py-3">
                                <small className="text-muted">
                                    Please enter valid details to continue.
                                </small>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
