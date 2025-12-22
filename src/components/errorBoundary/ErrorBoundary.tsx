import { Component, ErrorInfo } from "react";
import { ErrorBoundaryProps, ErrorBoundaryState } from "./ErrorBoundary.type";

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);

    this.state = {
      hasError: false,
      errorMessage: "",
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.log(info);

    this.setState({
      errorMessage: error?.message,
    });
  }

  render() {
    const { hasError, errorMessage } = this.state;

    if (hasError) {
      return <h1>{errorMessage || "Something is wrong"}</h1>;
    }

    return this.props.children;
  }
}
